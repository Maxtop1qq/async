// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     const success = Math.random() > 0.5;
//     if (success) {
//       resolve({ name: "sdafsa", age: "sdgsdg" });
//     } else {
//       reject({ error: "Ошибка 500" });
//     }
//   }, 1000);
// });
// promise
//   .then((body) => {
//     console.log("Успешно");
//     console.log(body);
//   })
//   .then(() => {
//     console.log("2 then");
//   })
//   .catch((error) => {
//     console.log("Фейл");
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("Я выполняюсь в любом случае");
//   });

// async function fetchData() {
//   try {
//     const result = await promise;
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log("выполняюсь в л случ");
//   }

//   return { name: "likilk" };
// }
// fetchData();

// async function getPosts() {
//   const result = await fetch("https://jsonplaceholder.typicode.com/posts");
//   const bodyResult = await result.json();
//   return bodyResult;
// }

// getPosts();

// async function getComments() {
//   const result = await fetch("https://jsonplaceholder.typicode.com/comments");
//   const bodyComment = await result.json();
//   return bodyComment;
// }
// async function render() {
//   loading.innerHTML = `<h1>Загрузка...</h1>`;
//   const bodyResult = await getPosts();
//   document.getElementById("posts").innerHTML = bodyResult
//     .map(
//       (el) => `
//     <div><h1>${el.title}</h1>
//     <p>${el.body}</p>
//     </div>
//     `,
//     )
//     .join("");
//   const bodyComment = await getComments();
//   console.log(bodyComment);
//   document.getElementById("comments").innerHTML = bodyComment
//     .map(
//       (el) => `
//     <div><h1>${el.name}</h1>
//    <h2>${el.email}</h2>
//     <p>${el.body}</p>
//     </div>
//     `,
//     )
//     .join("");
//   loading.innerHTML = ``;
// }
// render();

class Jsonplaceholder {
  constructor(url) {
    this.url = url;
    this.currentResourse = "posts";
  }
  getElemetns() {
    this.resourseBtn = document.querySelectorAll("[data-resource]");
    this.fetchAll = document.querySelector("#fetchAll");
    this.addItem = document.querySelector("#addItem");
    this.clearAll = document.querySelector("#clearAll");
    this.dataOutput = document.querySelector("#dataOutput");
    this.loading = document.querySelector(".loading");
    this.currentResourceEl = document.querySelector("#currentResource");
    this.itemCount = document.querySelector("#itemCount");
    this.searchIdEl = document.querySelector("#searchId");
    this.searchForm = document.querySelector("#searchForm");
  }
  init() {
    this.getElemetns();
    this.event();
  }

  event() {
    this.resourseBtn.forEach((element) => {
      element.addEventListener("click", () => {
        this.resourseBtn.forEach((element) => {
          if (element.classList.contains("active")) {
            element.classList.remove("active");
          }
        });
        element.classList.add("active");
        this.toggleCurrentResourse(element.dataset.resource);
      });
    });
    this.fetchAll.addEventListener("click", () => this.fetchData());
    this.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.fetchDataId(this.searchIdEl.value);
    });
  }
  toggleCurrentResourse(resource) {
    this.currentResourse = resource;
    this.currentResourceEl.textContent = `Текущий ресурс: ${resource}`;
  }
  async fetchData() {
    try {
      this.toggleLoading();
      const response = await fetch(`${this.url}${this.currentResourse}`);
      this.data = await response.json();
      this.itemCount.textContent = `Загружено: ${this.data.length} элементов`;
      this.displayData(this.data);
    } catch (error) {
      console.log("Ошибка");
      console.log(error);
    } finally {
      this.toggleLoading();
    }
  }
  async fetchDataId(id) {
    if (this.data) this.displayData(this.data[id - 1]);
    try {
      this.toggleLoading();
      const response = await fetch(`${this.url}${this.currentResourse}/${id}`);
      this.data = await response.json();
      this.displayData(this.data);
    } catch (error) {
      console.log("Ошибка");
      console.log(error);
    } finally {
      this.toggleLoading();
    }
  }
  displayData(data) {
    this.dataOutput.textContent = JSON.stringify(data, null, 2);
  }
  toggleLoading() {
    console.log(this.loading);
    this.loading.classList.toggle("hidden");
  }
}
const jsonPlaceHolderApp = new Jsonplaceholder(
  "https://jsonplaceholder.typicode.com/",
);
jsonPlaceHolderApp.getElemetns();
jsonPlaceHolderApp.init();
console.log(jsonPlaceHolderApp);
