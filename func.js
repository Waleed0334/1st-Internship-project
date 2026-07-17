
  const menuBtn = document.querySelector('.menu-btn');
  const navLink = document.querySelector('.navlink');
  const contactUs = document.querySelector('.contactus');

  menuBtn.addEventListener('click', () => {
    navLink.classList.toggle('active');
    contactUs.classList.toggle('active');
    menuBtn.classList.toggle('open'); // optional: for animating icon
  });

  // Close menu when a link is clicked (nice UX on mobile)
  document.querySelectorAll('.navlink a').forEach(link => {
    link.addEventListener('click', () => {
      navLink.classList.remove('active');
      contactUs.classList.remove('active');
      menuBtn.classList.remove('open');
    });
  });