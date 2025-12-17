export function promisesInActions() {
  console.log("promises ==========");
  const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(" fullfilled ");
    }, 30);
    // reject("Rejected");
  });

  myPromise.then((s) => {
    console.log("Hello " + s);
  });
  myPromise.then((s) => {
    console.log("Hello 5 " + s);
  });
  myPromise.then((s) => {
    console.log("Hello 6" + s);
  });
}

export function jokes() {
  console.log("========== JOKES ===========");
  console.log("URL: https://github.com/15Dkatz/official_joke_api");
  console.log("URL movies: https://imdbapi.dev");
  const divJokes = document.getElementById("jokes");

  fetch("https://official-joke-api.appspot.com/jokes/random/10")
    .then((response) => response.json())
    .then((results) => {
      results.forEach((value) => {
        const p = buildParagraphJoke(value);
        divJokes.appendChild(p);
      });
    });
}

function buildParagraphJoke(value) {
  const p = document.createElement("p");
  p.classList.add(
    "w-full",
    "max-w-xl",
    "bg-white",
    "rounded-xl",
    "shadow-md",
    "p-6",
    "mb-6",
  );
  p.innerHTML = `
            <span class="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full uppercase">${value.type}</span>
            <span class="block mt-3 text-xl text-gray-800"> ${value.setup}</span>
            <span class="block mt-4 text-xl font-bold text-gray-900">${value.punchline}</span>
          `;
  return p;
}

function buildParagraphMovies(movie) {
  const p = document.createElement("p");
  p.classList.add(
    "w-full",
    "max-w-xl",
    "bg-white",
    "rounded-xl",
    "shadow-md",
    "p-6",
    "mb-6",
  );
  p.innerHTML = `
            <span class="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full uppercase">${movie.type}</span>
            <span class="block mt-3 text-xl text-gray-800"> ${movie.primaryTitle}</span>
            <div class="w-100 h-100" style="background-image:url(${movie.primaryImage.url});background-position: center;background-repeat: no-repeat;background-size:cover;"></div>
          `;
  return p;
}

export function promiseAllInActions() {
  console.info("===== Promise all =======");
  const p1 = Promise.resolve(3);
  const p2 = 1337;
  const p3 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("foo");
    }, 100);
  });

  Promise.all([p1, p2, p3]).then((values) => {
    console.log(values);
  });
}

export function promiseAllWithOnePromiseRejected() {
  const p = Promise.all([1, 2, 3]);

  const p2 = Promise.all([1, 2, 3, Promise.resolve(444)]);

  const p3 = Promise.all([
    123,
    200,
    300,
    Promise.reject(new Error("very bad")),
  ]);

  console.log(p);

  console.log(p2);

  console.log(
    p3.then((results) => {
      results.forEach((value, key) => {
        console.log("value " + value.status + " key " + key);
      });
    }),
  );
}

async function searchMovies(title) {
  const response = await fetch(
    "https://api.imdbapi.dev/search/titles?query=" + title,
    {
      headers: {
        accept: "application/json",
      },
    },
  );

  return await response.json();
}

async function getProgrammingRandomJoke() {
  const response = await fetch(
    "https://official-joke-api.appspot.com/jokes/programming/random",
  );
  return await response.json();
}

export async function promiseWithAsyncFunc() {
  console.log("===== Promise with async func =========");
  const [shrekMovies, programmingJokes] = await Promise.allSettled([
    searchMovies("shrek"),
    getProgrammingRandomJoke(),
  ]);
  const div01 = document.getElementById("div-01");
  console.log("status =" + programmingJokes.status);
  if (programmingJokes.status === "fulfilled") {
    programmingJokes.value.forEach((value) => {
      const p = buildParagraphJoke(value);
      div01.appendChild(p);
    });
  } else {
    div01.innerHTML = "Unable to retrieve programming jokes!!!";
  }

  const div02 = document.getElementById("div-02");
  if (shrekMovies.status === "fulfilled") {
    shrekMovies.value.titles.forEach((value) => {
      const p = buildParagraphMovies(value);
      div02.appendChild(p);
    });
  } else {
    div02.innerHTML = "Unable to retrieve movies!!!!";
  }
  console.log("===== End Promise with async func =========");
}
