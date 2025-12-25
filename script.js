let works = JSON.parse(localStorage.getItem('works')) || {}
let savedAmounts = JSON.parse(localStorage.getItem('balance')) || {
    savedSalary: 0,
            savedExpense: 0,
            savedBalance: 0
}
let savedTransactionLists = JSON.parse(localStorage.getItem('transactions')) || [];
import key from './key.js'

const Cards = document.querySelectorAll('.card');
const allElems = document.querySelectorAll('.allElems');
const allElemsCloseBtn = document.querySelectorAll('.allElems .closeBtn');
const taskList = document.querySelector('.taskList')
const addTaskBtn = document.querySelector('#addTaskBtn')
const taskInput = document.querySelector('#taskInput')
const taskDetails = document.querySelector('#taskDetails')
const impBox = document.querySelector('#impBox')
const form = document.querySelector('.addTask form')
const wholeDayPlanContainer = document.querySelector('#planContainer')


function pageOpenClose() {
    Cards.forEach(item => {
        item.addEventListener('click', () => {
            allElems[item.id].style.display = 'block'
        })
    })

    allElemsCloseBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            setTimeout(() => {
                allElems[btn.id].style.display = 'none'
            }, 70)
        })
    })
}
pageOpenClose()


const taskData = JSON.parse(localStorage.getItem('saveTask')) || [];



function addNewTask() {
    let clutter = ''
    taskData.forEach((item, id) => {
        let taskDiv = document.createElement('div')
        taskDiv.classList.add('task');
        clutter = `
        <h2>${item.name}<span class='${item.isImp}' >Imp</span></h2 >
        <button id='${id}'>Task Completed</button>
        `
        taskDiv.innerHTML = clutter;
        taskList.appendChild(taskDiv);

        const deleteBtn = taskDiv.querySelector('button')
        deleteBtn.addEventListener('click', () => {
            taskData.splice(id, 1);
            localStorage.setItem('saveTask', JSON.stringify(taskData))
            taskList.innerHTML = ''
            addNewTask()
        })
    })
}
addNewTask()


form.addEventListener('submit', (e) => {
    taskList.innerHTML = '';
    e.preventDefault();
    taskData.push({ name: taskInput.value, details: taskDetails.value, isImp: impBox.checked })
    localStorage.setItem('saveTask', JSON.stringify(taskData))
    taskInput.value = ''
    taskDetails.value = ''
    impBox.checked = false;
    addNewTask()
})



let time = Array.from({ length: 18 }, (item, id) => `${6 + id > 12 ? `${0 + id - 6}  ` : ` ${6 + id}  `} : 00 - ${7 + id > 12 ? `${0 + id - 5} ` : ` ${7 + id} `}: 00 `)


let wholeDayWork = ''



time.forEach((item, id) => {
    let savedWork = works[id] || ''
    wholeDayWork += `<div class="time-plan">
                    <p>${item}</p>
                    <input value='${savedWork}' type="text" name="" id='${id}' placeholder="...">
                </div>`

})

wholeDayPlanContainer.innerHTML = wholeDayWork;

let workInput = wholeDayPlanContainer.querySelectorAll('input')

workInput.forEach((item, id) => {
    item.addEventListener('input', () => {
        works[id] = item.value;
        localStorage.setItem('works', JSON.stringify(works))
    })

})

const quote = document.querySelector('.motivation-2 h2')
const author = document.querySelector('.motivation-3 h2');
let api = 'https://dummyjson.com/quotes/random';

async function getQuotes() {
    try {
        let response = await fetch(api);

        if (!response.ok) {
            throw new Error('Failed to fetch')
        }
        let data = await response.json();
        quote.innerHTML = data.quote
        author.innerHTML = data.author
    }

    catch (error) {
        quote.innerHTML = 'something went wrong'
        author.innerHTML = ''
        console.log(error)

    }



}
getQuotes()

function pomodoro() {

    const timeText = document.querySelector('.timer-box p')
    const startTimer = document.querySelector('.timer-btns .start')
    const pauseTimer = document.querySelector('.timer-btns .pause')
    const resetTimer = document.querySelector('.timer-btns .reset')

    let totalTime = 25 * 60;


    function updateTimer() {
        let minutes = Math.floor(totalTime / 60);
        let newMinutes = minutes.toString().padStart(2, '0')
        let seconds = (totalTime % 60)
        let newSeconds = seconds.toString().padStart(2, '0')
        timeText.innerHTML = `${newMinutes} : ${newSeconds}`
    }

    let startTimerInterval;

    let workOrBreak = document.querySelector('.workOrBreak')
    let workTime = true;
    function startTime() {
        startTimerInterval = setInterval(() => {
            if (workTime) {
                if (totalTime > 0) {
                    totalTime--
                } else {
                    workOrBreak.innerText = 'Break Time'
                    workOrBreak.style.backgroundColor = 'var(--myblue)'
                    workTime = false;
                    totalTime = 5 * 60;
                    clearInterval(startTimerInterval)
                }
                updateTimer()
            }
            else {
                if (totalTime > 0) {
                    totalTime--
                } else {
                    workOrBreak.innerText = 'Work Time'
                    workOrBreak.style.backgroundColor = 'var(--safe)'
                    workTime = true;
                    totalTime = 25 * 60;
                    clearInterval(startTimerInterval)
                }
                updateTimer()
            }


        }, 10)
    }


    startTimer.addEventListener('click', () => {
        clearInterval(startTimerInterval);
        startTime()
    })

    pauseTimer.addEventListener('click', () => {
        clearInterval(startTimerInterval);
    })

    resetTimer.addEventListener('click', () => {
        if (workTime) {
            totalTime = 25 * 60;
        } else {
            totalTime = 5 * 60;
        }
        clearInterval(startTimerInterval);
        updateTimer()
    })
}
pomodoro()

function themeChanger() {
    const changeThemeBtn = document.querySelector('.themeChangerContainer button');

    let flag = 1;

    changeThemeBtn.addEventListener('click', () => {
        const rootVar = document.documentElement.style;

        if (flag === 1) {
            rootVar.setProperty('--pri', '#faf7f2')
            rootVar.setProperty('--sec', '#e8c5cf')
            rootVar.setProperty('--tri', '#2f5d50')
            rootVar.setProperty('--quad', '#cfe6d6')
            rootVar.setProperty('--safe', '#351c75')
            rootVar.setProperty('--myred', '#a81ec4ff')
            flag = 2
        } else if (flag === 2) {
            rootVar.setProperty('--pri', '#3b3632')
            rootVar.setProperty('--sec', '#f6be00')
            rootVar.setProperty('--tri', '#783f04')
            rootVar.setProperty('--quad', '#ffffffff')
            rootVar.setProperty('--safe', '#ff5e00ff')
            rootVar.setProperty('--myred', '#c8102e')
            flag = 3;
        } else if (flag == 3) {
            rootVar.setProperty('--pri', '#a022a7')
            rootVar.setProperty('--sec', '#411c4f')
            rootVar.setProperty('--tri', '#ff520dff')
            rootVar.setProperty('--quad', '#ffcc5e')
            rootVar.setProperty('--safe', '#ec6fff')
            rootVar.setProperty('--myred', '#e65971ff')
            flag = 4;
        } else {
            rootVar.setProperty('--pri', '#181C14')
            rootVar.setProperty('--sec', '#3C3D37')
            rootVar.setProperty('--tri', '#697565')
            rootVar.setProperty('--quad', '#ECDFCC')
            rootVar.setProperty('--safe', 'rgb(39, 163, 39)')
            rootVar.setProperty('--myred', 'crimson')
            flag = 1;
        }
    })
}
themeChanger();


function widget() {

    let currentDate = document.querySelector('#currentDate')
    let currentTime = document.querySelector('#currentTime')
    let currentCity = document.querySelector('#city');
    let currentTemp = document.querySelector('#currentTemp')
    let rain = document.querySelector('#rain')
    let percipitaion = document.querySelector('#percipitaion')
    let humidity = document.querySelector('#humidity')
    let wind = document.querySelector('#wind');
    let widgetBackground = document.querySelector('.weatherWidget');

    async function weather() {
        let city = 'dhanpunji';
        try {
            let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${key}&q=${city}`)
            if (!response.ok) {
                throw new Error('something went wrong')
            }
            let data = await response.json();
            currentTemp.innerText = `${data.current.temp_c}°C`
            wind.innerText = `Wind: ${data.current.wind_kph} km/h`
            humidity.innerText = `Humidity: ${data.current.humidity}%`
            rain.innerText = data.current.condition.text
            percipitaion.innerText = `Precipitation: ${data.current.precip_in}%`
            currentCity.innerText = data.location.name;
        }
        catch (error) {
            console.error(error)
        }
    }
    weather()

    function Time() {

        const months = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

        let date = new Date;
        let todayDate = date.getDate()
        let year = date.getFullYear();
        let month = date.getMonth()
        let day = date.getDay()
        let hour = date.getHours();
        let min = date.getMinutes()
        let sec = date.getSeconds()
        currentDate.innerText = `${todayDate} ${months[month]}, ${year}`
        currentTime.innerText = `${days[day - 1]}, ${hour > 12 ? hour - 12 : hour}:${min}:${sec} ${hour < 12 ? 'AM' : 'PM'}`

        if (hour > 7 && hour < 16) {
            widgetBackground.style.backgroundImage = `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`;
        }
        else if (hour >= 16 && hour < 19) {
            widgetBackground.style.backgroundImage = `url('https://images.unsplash.com/photo-1472120435266-53107fd0c44a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`;
        } else {
            widgetBackground.style.backgroundImage = `url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=894&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`;

        }

    }

    setInterval(() => {
        Time();
    }, 1000)


}
widget()


function ExpenseTrackerPage(){

let totalExpense = savedAmounts.savedExpense;
let balance = savedAmounts.savedBalance;
let currentSalary = savedAmounts.savedSalary;
const transactionContainer = document.querySelector('.transactionList');



totalAmount.innerText = `₹ ${currentSalary}`;
leftBalance.innerText = `₹ ${balance} `
expenseCost.innerText = `₹ ${totalExpense}`;
let savedClutter = ''
savedTransactionLists.forEach(item => {

   savedClutter = `<div class="singleTransaction">
                            <p>${item.itemName}</p>
                            ${item.itemType == 'income' ? `<p class = credited >+ ₹ ${item.itemAmount}</p>` : `<p class = debited >- ₹ ${item.itemAmount}</p>`}
                        </div>` + savedClutter

    transactionContainer.innerHTML = savedClutter
    
})



let clutter = ''

function expenseTracker() {
    let totalAmount = document.querySelector('#totalAmount')
    let expenseCost = document.querySelector('#expenseCost')
    let leftBalance = document.querySelector('#leftBalance')
    let selected = document.querySelector('#selectedType')
    let addExpense = document.querySelector('#addExpense')
    let amountName = document.querySelector('#amountName')
    let amount = document.querySelector('#amount');

    function clearInputs() {
        amountName.value = ''
        amount.value = ''
        selected.value = 'type'
    }

    addExpense.addEventListener('click', () => {
        let amountNum = Number(amount.value);

        if (amountName.value == '' || amount.value == '' || selected.value == 'type') {
            alert('Please give all the inputs');
            return;
        }

        if (selected.value == 'expense' && balance < amountNum) {
            alert('Insufficient balance.')
            clearInputs()
            return
        }

        clutter = `<div class="singleTransaction">
                            <p>${amountName.value}</p>
                            ${selected.value == 'income' ? `<p class = credited >+ ₹ ${amountNum}</p>` : `<p class = debited >- ₹ ${amountNum}</p>`}
                        </div>`

        transactionContainer.innerHTML = clutter + transactionContainer.innerHTML;

        savedTransactionLists.push({
            itemName: amountName.value,
            itemAmount: amountNum,
            itemType: selected.value
        })
        localStorage.setItem('transactions', JSON.stringify(savedTransactionLists))



        if (amountName.value.toLowerCase() == 'salary' && selected.value == 'income') {
            currentSalary = amountNum;
            totalAmount.innerText = `₹ ${currentSalary}`;
            balance += amountNum;
            leftBalance.innerText = `₹ ${balance} `
            clearInputs()
        }
        if (selected.value == 'income') {
            balance += amountNum;
            leftBalance.innerText = `₹ ${balance}`;
            amountName.innerText = ''
            clearInputs()

        } else if (selected.value == 'expense' && balance > amountNum) {
            totalExpense -= amountNum;
            balance -= amountNum;
            expenseCost.innerText = `₹ ${totalExpense}`;
            leftBalance.innerText = `₹ ${balance}`;
            clearInputs()
        }

        savedAmounts = {
            savedSalary: currentSalary,
            savedExpense: totalExpense,
            savedBalance: balance
        }

        localStorage.setItem('balance', JSON.stringify(savedAmounts))




    })

}
expenseTracker();
}

ExpenseTrackerPage()























