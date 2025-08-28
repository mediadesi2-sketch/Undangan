function openInvitation() {
    document.getElementById('splash').style.display = 'none';
    document.getElementById('main-content').classList.remove('hidden');
    const audio = document.getElementById('bg-music');
    audio.play().catch(err => {
        alert("Klik lagi untuk mengaktifkan musik (dibatasi browser)");
    });
}