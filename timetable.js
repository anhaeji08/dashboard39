exports.handler = async (event) => {
  const { date } = event.queryStringParameters || {};
  const KEY = 'demo';
  const OFFICE = 'E10';
  const SCHOOL = 'E100000237';
  const GRADE = 3;
  const CLASS = 9;

  const url = `https://open.neis.go.kr/hub/hisTimetable?KEY=${KEY}&Type=json&ATPT_OFCDC_SC_CODE=${OFFICE}&SD_SCHUL_CODE=${SCHOOL}&AY=2026&SEM=1&ALL_TI_YMD=${date}&GRADE=${GRADE}&CLASS_NM=${CLASS}`;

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
