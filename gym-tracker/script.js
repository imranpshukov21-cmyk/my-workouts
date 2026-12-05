const muscleNames = {
    "m-chest": "Chest",
    "m-back": "Back",
    "m-biceps": "Biceps",
    "m-triceps": "Triceps",
    "m-shoulders-f": "Shoulders (Front/Side)",
    "m-shoulders-b": "Rear Delts",
    "m-quads": "Quads",
    "m-hamstrings": "Hamstrings",
    "m-calves": "Calves"
};

const commonUpper = new Array(
    { id: "chest_1", name: "Incline Dumbbell Press 45°", defaultPlan: "20kg: 9 / 9 / 8", sets: 3, muscles: new Array("m-chest", "m-shoulders-f") },
    { id: "chest_2", name: "Cable Chest Fly", defaultPlan: "25kg each: 12 / 10 / 11", sets: 3, muscles: new Array("m-chest") },
    { id: "chest_3", name: "Pec Deck Fly", defaultPlan: "30kg×12 / 40kg×10 / 40kg×14", sets: 3, muscles: new Array("m-chest") },
    { id: "back_1", name: "Wide-Grip Lat Pulldown", defaultPlan: "60kg: 12 / 10 / 12", sets: 3, muscles: new Array("m-back") },
    { id: "back_2", name: "Close-Grip Lat Pulldown", defaultPlan: "45kg: 8 / 10 / 10", sets: 3, muscles: new Array("m-back", "m-biceps") },
    { id: "back_3", name: "Seated Cable Row", defaultPlan: "45kg: 12 / 12 / 10", sets: 3, muscles: new Array("m-back") },
    { id: "bic_2", name: "Reverse Hammer Curls", defaultPlan: "12kg: 12 / 12 / 12", sets: 3, muscles: new Array("m-biceps") },
    { id: "bic_3", name: "Incline Dumbbell Curls", defaultPlan: "10kg: 8 / 8 / 8", sets: 3, muscles: new Array("m-biceps") },
    { id: "bic_5", name: "Wide-Grip Barbell 21s (+5kg/side)", defaultPlan: "7 bottom / 7 top / 7 full", sets: 3, muscles: new Array("m-biceps") },
    { id: "bic_6", name: "Dumbbell Curls + 90° Hold (8kg)", defaultPlan: "10 reps / 10s hold / 10 reps", sets: 3, muscles: new Array("m-biceps") },
    { id: "tric_1", name: "Rope Tricep Pushdown", defaultPlan: "20kg: 15 / 15 / 15", sets: 3, muscles: new Array("m-triceps") },
    { id: "tric_2", name: "Overhead Cable Extension", defaultPlan: "Working sets", sets: 3, muscles: new Array("m-triceps") }
);

const schedule = new Array(
    {
        dayName: "MON",
        jsDay: 1,
        exercises: new Array(
            { id: "base_bench", name: "Barbell Bench Press", defaultPlan: "Working sets", sets: 3, muscles: new Array("m-chest", "m-triceps", "m-shoulders-f") },
            ...commonUpper
        )
    },
    {
        dayName: "WED",
        jsDay: 3,
        exercises: new Array(
            { id: "base_squat", name: "Barbell Back Squat", defaultPlan: "60×10 | 70×10 | max 110", sets: 3, muscles: new Array("m-quads", "m-hamstrings") },
            { id: "legs_2", name: "Leg Extension", defaultPlan: "40 / 50 / 60kg × 15", sets: 3, muscles: new Array("m-quads") },
            { id: "legs_3", name: "Lying Leg Curl", defaultPlan: "30 / 40 / 50kg × 15", sets: 3, muscles: new Array("m-hamstrings") },
            { id: "legs_4", name: "Calf Raises", defaultPlan: "40kg × 20", sets: 3, muscles: new Array("m-calves") },
            { id: "shld_1", name: "Dumbbell Lateral Raises", defaultPlan: "8kg: 20 / 20 / 20", sets: 3, muscles: new Array("m-shoulders-f", "m-shoulders-b") },
            { id: "shld_2", name: "Reverse Pec Deck", defaultPlan: "40 / 45 / 50kg × 15", sets: 3, muscles: new Array("m-shoulders-b") },
            { id: "shld_3", name: "Dumbbell Raises (14kg)", defaultPlan: "14kg: 12 / 12 / 12", sets: 3, muscles: new Array("m-shoulders-f") }
        )
    },
    {
        dayName: "FRI",
        jsDay: 5,
        exercises: new Array(
            { id: "base_deadlift", name: "Deadlift", defaultPlan: "Working sets", sets: 3, muscles: new Array("m-back", "m-hamstrings") },
            { id: "fri_pullups", name: "Wide-Grip Pull-Ups", defaultPlan: "Working sets", sets: 3, muscles: new Array("m-back", "m-biceps") },
            ...commonUpper,
            { id: "fri_facepull", name: "Cable Face Pulls", defaultPlan: "Working sets", sets: 3, muscles: new Array("m-shoulders-b", "m-back") }
        )
    }
);

const tabsBox = document.getElementById('tabs-box');
const cardsBox = document.getElementById('cards-box');

let dayInputs = JSON.parse(localStorage.getItem('gymDayInputs_v2')) || {};
let lastExerciseData = JSON.parse(localStorage.getItem('gymLastEx_v2')) || {};

const today = new Date().getDay();
let activeTabIndex = schedule.findIndex(d => d.jsDay === today);
if (activeTabIndex === -1) activeTabIndex = 0;

function saveInput(dayName, exId, setNum, field, value) {
    const dayKey = dayName + '_' + exId + '_' + setNum;
    if (!dayInputs[dayKey]) dayInputs[dayKey] = { weight: '', reps: '', done: false };
    dayInputs[dayKey][field] = value;
    localStorage.setItem('gymDayInputs_v2', JSON.stringify(dayInputs));
    updateLastRecord(exId, setNum, field, value);
}

function updateLastRecord(exId, setNum, field, value) {
    if (!lastExerciseData[exId]) lastExerciseData[exId] = {};
    if (!lastExerciseData[exId][setNum]) lastExerciseData[exId][setNum] = { weight: '', reps: '' };
    lastExerciseData[exId][setNum][field] = value;
    localStorage.setItem('gymLastEx_v2', JSON.stringify(lastExerciseData));
}

function toggleCheck(dayName, exId, setNum, btn) {
    const dayKey = dayName + '_' + exId + '_' + setNum;
    if (!dayInputs[dayKey]) dayInputs[dayKey] = { weight: '', reps: '', done: false };
    
    dayInputs[dayKey].done = !dayInputs[dayKey].done;
    btn.classList.toggle('done');

    if (dayInputs[dayKey].done) {
        const lastSet = lastExerciseData[exId] && lastExerciseData[exId][setNum];
        if (!dayInputs[dayKey].weight && lastSet && lastSet.weight) dayInputs[dayKey].weight = lastSet.weight;
        if (!dayInputs[dayKey].reps && lastSet && lastSet.reps) dayInputs[dayKey].reps = lastSet.reps;
        updateLastRecord(exId, setNum, 'weight', dayInputs[dayKey].weight);
        updateLastRecord(exId, setNum, 'reps', dayInputs[dayKey].reps);
        startTimer(90);
    }

    localStorage.setItem('gymDayInputs_v2', JSON.stringify(dayInputs));
    updateMuscleMap();
}

function updateMuscleMap() {
    document.querySelectorAll('.muscle').forEach(el => el.classList.remove('worked'));
    
    const dayObj = schedule[activeTabIndex];
    const workedSet = new Set();

    dayObj.exercises.forEach(ex => {
        let isExWorked = false;
        for (let i = 1; i <= ex.sets; i++) {
            const dayKey = dayObj.dayName + '_' + ex.id + '_' + i;
            if (dayInputs[dayKey] && dayInputs[dayKey].done) {
                isExWorked = true;
                break;
            }
        }
        if (isExWorked && ex.muscles) {
            ex.muscles.forEach(mId => workedSet.add(mId));
        }
    });

    const namesList = new Array();
    workedSet.forEach(mId => {
        const el = document.getElementById(mId);
        if (el) el.classList.add('worked');
        if (muscleNames[mId]) namesList.push(muscleNames[mId]);
    });

    const textEl = document.getElementById('worked-list');
    if (textEl) {
        if (namesList.length > 0) {
            textEl.style.color = '#DAF1DE';
            textEl.textContent = namesList.join(' • ');
        } else {
            textEl.style.color = '#8EB69B';
            textEl.textContent = 'Check off sets to see worked muscles';
        }
    }
}

function finishWorkout() {
    const dayObj = schedule[activeTabIndex];
    const workedText = document.getElementById('worked-list').textContent;
    
    dayObj.exercises.forEach(ex => {
        for (let i = 1; i <= ex.sets; i++) {
            const dayKey = dayObj.dayName + '_' + ex.id + '_' + i;
            if (dayInputs[dayKey]) {
                if (dayInputs[dayKey].weight) updateLastRecord(ex.id, i, 'weight', dayInputs[dayKey].weight);
                if (dayInputs[dayKey].reps) updateLastRecord(ex.id, i, 'reps', dayInputs[dayKey].reps);
                dayInputs[dayKey] = { weight: '', reps: '', done: false };
            }
        }
    });

    localStorage.setItem('gymDayInputs_v2', JSON.stringify(dayInputs));
    renderCards(activeTabIndex);
    alert('Workout completed! Worked: ' + workedText);
}

function getPlanText(ex) {
    const history = lastExerciseData[ex.id];
    if (!history) return 'Plan: ' + ex.defaultPlan;

    let parts = new Array();
    for (let i = 1; i <= ex.sets; i++) {
        const s = history[i];
        if (s && (s.weight || s.reps)) {
            parts.push((s.weight || 0) + 'kg×' + (s.reps || 0));
        }
    }

    return parts.length > 0 ? 'Plan (last time): ' + parts.join(' | ') : 'Plan: ' + ex.defaultPlan;
}

function renderTabs() {
    tabsBox.innerHTML = '';
    schedule.forEach((item, index) => {
        const btn = document.createElement('button');
        btn.className = index === activeTabIndex ? 'tab active' : 'tab';
        btn.textContent = item.dayName;
        btn.style.flex = '1';
        btn.onclick = () => {
            activeTabIndex = index;
            renderTabs();
            renderCards(index);
        };
        tabsBox.appendChild(btn);
    });
}

function renderCards(dayIndex) {
    cardsBox.innerHTML = '';
    const dayObj = schedule[dayIndex];

    dayObj.exercises.forEach(ex => {
        const card = document.createElement('section');
        card.className = 'card';

        const title = document.createElement('h2');
        title.textContent = ex.name;
        card.appendChild(title);

        const plan = document.createElement('p');
        plan.style.cssText = 'color: #8EB69B; font-size: 13px; margin-bottom: 12px;';
        plan.textContent = getPlanText(ex);
        card.appendChild(plan);

        for (let i = 1; i <= ex.sets; i++) {
            const dayKey = dayObj.dayName + '_' + ex.id + '_' + i;
            const rec = dayInputs[dayKey] || { weight: '', reps: '', done: false };
            const lastSet = (lastExerciseData[ex.id] && lastExerciseData[ex.id][i]) || { weight: '', reps: '' };

            const row = document.createElement('div');
            row.className = 'set-row';

            const numSpan = document.createElement('span');
            numSpan.textContent = '#' + i;
            const weightInput = document.createElement('input');
weightInput.type = 'number';
weightInput.placeholder = lastSet.weight ? lastSet.weight + ' kg' : 'Kg';
weightInput.value = rec.weight;
weightInput.oninput = (e) => saveInput(dayObj.dayName, ex.id, i, 'weight', e.target.value);
const repsInput = document.createElement('input');
repsInput.type = 'number';
repsInput.placeholder = lastSet.reps ? String(lastSet.reps) : 'Reps';
repsInput.value = rec.reps;
repsInput.oninput = (e) => saveInput(dayObj.dayName, ex.id, i, 'reps', e.target.value);
const checkBtn = document.createElement('button');
checkBtn.className = rec.done ? 'check-btn done' : 'check-btn';
checkBtn.textContent = '✓';
checkBtn.onclick = () => toggleCheck(dayObj.dayName, ex.id, i, checkBtn);
row.appendChild(numSpan);
row.appendChild(weightInput);
row.appendChild(repsInput);
row.appendChild(checkBtn);
card.appendChild(row);
}
cardsBox.appendChild(card);
});
const finishBtn = document.createElement('button');
finishBtn.textContent = 'Finish Workout';
finishBtn.style.cssText = 'width: 100%; padding: 16px; background: #8EB69B; color: #051F20; border: none; border-radius: 14px; font-size: 16px; font-weight: bold; margin-top: 8px;';
finishBtn.onclick = finishWorkout;
cardsBox.appendChild(finishBtn);
updateMuscleMap();
}
let timerInterval;
function startTimer(seconds) {
clearInterval(timerInterval);
let remaining = seconds;
updateTimerDisplay(remaining);
timerInterval = setInterval(() => {
remaining--;
if (remaining <= 0) {
clearInterval(timerInterval);
document.getElementById('timer').textContent = 'READY!';
if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
} else {
updateTimerDisplay(remaining);
}
}, 1000);
}
function stopTimer() {
clearInterval(timerInterval);
document.getElementById('timer').textContent = '00:00';
}
function updateTimerDisplay(sec) {
const m = String(Math.floor(sec / 60)).padStart(2, '0');
const s = String(sec % 60).padStart(2, '0');
document.getElementById('timer').textContent = m + ':' + s;
}
const quotes = new Array(
'"Listen to yourself — and one day it will happen."',
'"You are doing this for yourself."',
'"Hard times create strong people. Just do the first set."',
'"Nobody is coming to lift that weight for you. Just you and the iron."',
'"Even the toughest workout beats the regret of giving up."',
'"When life gets heavy, iron is the best therapy. Leave it all in the set."',
'"You already showed up — half the battle with yourself is already won."',
'"One small step today is your new PR next month."'
);
let quoteIdx = Math.floor(Math.random() * quotes.length);
function initMotivation() {
const savedGoal = localStorage.getItem('myGymGoal');
if (savedGoal) {
document.getElementById('user-goal').textContent = savedGoal;
}
document.getElementById('daily-quote').textContent = quotes[quoteIdx];
}
function nextQuote() {
quoteIdx = (quoteIdx + 1) % quotes.length;
document.getElementById('daily-quote').textContent = quotes[quoteIdx];
}
function editGoal() {
const current = localStorage.getItem('myGymGoal') || '';
const newGoal = prompt('Enter your main goal:', current);
if (newGoal !== null && newGoal.trim() !== '') {
localStorage.setItem('myGymGoal', newGoal.trim());
document.getElementById('user-goal').textContent = newGoal.trim();
}
}
renderTabs();
renderCards(activeTabIndex);
initMotivation();