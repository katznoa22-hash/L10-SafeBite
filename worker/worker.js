// L10-SafeBite API: does a dish contain nuts?
// All data is fictional and must not be used for real allergy decisions.
//
// GET /?dish=1 | 2 | 3

const DISHES = {
  '1': { dish: 'פסטה פסטו', nuts: true, answer: 'כן, יש במנה אגוזים.' },
  '2': { dish: 'פיצה מרגריטה', nuts: false, answer: 'לא, אין במנה אגוזים.' },
  '3': { dish: 'עוגת שוקולד ואגוזים', nuts: true, answer: 'כן, יש בעוגה אגוזים.' },
};

const HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Content-Type': 'application/json; charset=utf-8',
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), { status, headers: HEADERS });
}

export default {
  fetch(request) {
    const id = new URL(request.url).searchParams.get('dish');

    // Object.hasOwn rejects inherited keys such as "constructor".
    if (!Object.hasOwn(DISHES, id)) {
      return json({ error: 'המנה לא נמצאה. יש לבחור מנה 1, 2 או 3.' }, 404);
    }

    return json(DISHES[id]);
  },
};
