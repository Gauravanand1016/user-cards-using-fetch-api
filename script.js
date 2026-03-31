function getUsers(){
    fetch("https://randomuser.me/api/?results=3")
  .then((raw) => raw.json())
  .then((data) => {
        document.querySelector(".users").innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "flex gap-6";

    data.results.forEach(function (user) {

      const card = document.createElement("div");
      card.className = "flex items-center gap-4 bg-gray-800/60 backdrop-blur-md border border-gray-700 rounded-xl px-6 py-4 shadow-lg w-[350px]";

      const image = document.createElement("img");
      image.src = user.picture.large;
      image.className = "w-14 h-14 rounded-full border border-gray-600";

      const info = document.createElement("div");
      info.className = "flex flex-col";

      const username = document.createElement("h2");
      username.className = "text-white font-semibold text-lg";
      username.textContent = user.name.first + " " + user.name.last;

      const userEmail = document.createElement("p");
      userEmail.className = "text-gray-400 text-sm";
      userEmail.textContent = user.email;

      const status = document.createElement("span");
      status.className = "text-green-400 text-xs mt-1";
      status.textContent = "Active";

      info.appendChild(username);
      info.appendChild(userEmail);
      info.appendChild(status);

      card.appendChild(image);
      card.appendChild(info);

      wrapper.appendChild(card);
    });

    document.querySelector(".users").appendChild(wrapper); 
});


}
getUsers();
document.querySelector("#refreshBtn").
addEventListener("click",function(){
    getUsers();

})