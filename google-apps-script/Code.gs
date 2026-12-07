/**
 * Garmin Personal API token relay.
 *
 * Deploy as a Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Store these values under Project Settings > Script properties:
 *   GARMIN_PERSONAL_API_KEY = your Garmin Personal API key
 *   GARMIN_RELAY_SECRET = a long random secret shared only with Supabase
 *
 * The Garmin key and relay secret must never be placed in this repository.
 */
function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty('GARMIN_PERSONAL_API_KEY');
  const expectedSecret = props.getProperty('GARMIN_RELAY_SECRET');

  if (!apiKey || !expectedSecret) {
    return json({ ok: false, error: 'Apps Script is not configured.' });
  }

  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (_) {
    return json({ ok: false, error: 'Invalid JSON body.' });
  }

  if (!body.relaySecret || body.relaySecret !== expectedSecret) {
    return json({ ok: false, error: 'Unauthorized.' });
  }

  try {
    const response = UrlFetchApp.fetch(
      'https://personal.connectapi.garmin.com/personalapitoken-service/personal-api/personal-api-key/token',
      {
        method: 'post',
        headers: {
          Accept: '*/*',
          Authorization: 'ApiKey ' + apiKey
        },
        muteHttpExceptions: true
      }
    );

    const status = response.getResponseCode();
    const token = response.getContentText().trim().replace(/^"|"$/g, '');

    if (status < 200 || status >= 300 || !token) {
      // Do not return Garmin's response body: it may contain sensitive diagnostics.
      console.error('Garmin token exchange failed with HTTP ' + status);
      return json({ ok: false, status: status, error: 'Garmin token exchange failed.' });
    }

    return json({ ok: true, token: token, fetchedAt: new Date().toISOString() });
  } catch (err) {
    console.error('Token relay network error: ' + String(err));
    return json({ ok: false, error: 'Could not reach Garmin token service.' });
  }
}

function json(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
