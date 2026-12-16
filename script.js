const text = document.querySelector('#text');
const author = document.querySelector('#author');
const btn = document.querySelector('#btn');

async function getQuote() {
    btn.disabled = true;
    try {
        const res = await fetch('https://dummyjson.com/quotes/random');
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        text.textContent = `"${data.quote}"`;
        author.textContent = `— ${data.author}`;
    } catch {
        text.textContent = 'Could not load a quote. Try again.';
        author.textContent = '';
    }
    btn.disabled = false;
}

const copy = document.querySelector('#copy');
copy.onclick = async () => {
    await navigator.clipboard.writeText(`${text.textContent} ${author.textContent}`);
    copy.textContent = 'Copied!';
    setTimeout(() => copy.textContent = 'Copy', 1500);
};

btn.onclick = getQuote;
getQuote();

const dark = document.querySelector('#dark');

dark.onchange = () => {
    if (dark.checked) {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
};