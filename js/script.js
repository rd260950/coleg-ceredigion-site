function openCourseModal() {
    document.getElementById('courseModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeCourseModal() {
    document.getElementById('courseModal').classList.remove('open');
    document.body.style.overflow = '';
}
document.getElementById('courseModal').addEventListener('click', function (e) {
    if (e.target === this) closeCourseModal();
});
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeCourseModal();
});