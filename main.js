
const result = document.getElementById('result');
const filter = document.getElementById('filter');

const listItems = [];

async function init() {
  await getData();
}

init();

filter.addEventListener('input', (e) => fliterData(e.target.value));

function fliterData(searchTerm) {
    listItems.forEach(item => {
        if(item.innerText.toLowerCase().includes(searchTerm.toLowerCase())){
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }

    });
}

async function getData () {
    const res = await fetch('https://randomuser.me/api/?results=50');

    const {results} = await res.json();

    result.innerHTML = '';

    results.forEach(user => {
        const li = document.createElement('li');     
        listItems.push(li);
        li.classList.add('flex', 'p-[20px]','border-b-[1px]',
            'border-[#eee]','border-solid','last:border-b-0');

        li.innerHTML = `
        <img class="rounded-[50%] cover h-[50px] w-[50px]" src="${user.picture.large}" alt="${user.name.first}" />
        <div class="ml-[10px]">
            <h4 class="m-[0_0_10px]">${user.name.first} ${user.name.last}</h4>
            <p class="text-[12px]">${user.location.city}, ${user.location.country}</p>
        </div>
        `;
        result.appendChild(li);
    });


}
