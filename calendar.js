exports.handler = async (event) => {
  const GCAL_KEY = 'AIzaSyC5yuGMeZDszOZ5QlMqT_qpIchlzdfBqr0';
  const GCAL_ID = '532f816c98ba39d1a488e4d4c42326e06ee9340a19724cd7eb4010c66ab062e1@group.calendar.google.com';
  const { timeMin, timeMax } = event.queryStringParameters || {};

  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(GCAL_ID)}/events?key=${GCAL_KEY}&timeMin=${timeMin}&timeMax=${timeMax}&singleEvents=true&orderBy=startTime`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
};
