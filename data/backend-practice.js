const xhr = new XMLHttpRequest();

xhr.addEventListener('load',() => {
  console.log(xhr.response);
});

xhr.open('GET','https://supersimplebackend.dev'); // get means get some infromation from the backend
xhr.send();
