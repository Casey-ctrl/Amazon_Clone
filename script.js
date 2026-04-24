const scrollContainer = document.querySelectorAll('.products');
for(const items of scrollContainer) {
    items.addEventListener('wheel', (e)=>{
        e.preventDefault();
        items.scrollLeft += e.deltaY;
    })
}