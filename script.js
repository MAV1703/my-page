let skillsBtns = document.querySelectorAll('.headerBtn');
skillsBtns.forEach(function(skillsBtn)
{
    skillsBtn.addEventListener('click', function()
    {
        skillsBtn.nextElementSibling.classList.toggle('hide');
        skillsBtn.parentElement.classList.toggle('fullSize');
        }
    )
});



let projectHeaderLinks = document.querySelectorAll('.projectHeaderLink');
projectHeaderLinks.forEach(function(header)
{
    header.addEventListener('click', function()

    {
        projectHeaderLinks.forEach(function(p)
        {
            p.classList.remove('selectedProjectLink');
        }
    );
        this.classList.add('selectedProjectLink');
    });
}
);



let screenshots = document.querySelectorAll('.screenshotImg');
screenshots.forEach(function(pic)
{
    pic.addEventListener('click', function()
        {
            this.closest('.projectBody').classList.toggle('bigCarousel');
        }
    );
}
);


let descriiptionLinks = document.querySelectorAll('.descriiptionLink');
descriiptionLinks.forEach(function(link)
    {
        link.addEventListener('click', function()
        {
            let project = link.closest('.project');
            project.querySelector('.carousel').classList.add('none');
            project.querySelector('.projectDescription').classList.remove('none');

        }
        );
    }
);



let screenshotsLinks = document.querySelectorAll('.screenshotsLink');
screenshotsLinks.forEach(function(link)
    {
        link.addEventListener('click', function()
        {
            let project = link.closest('.project');
            project.querySelector('.carousel').classList.remove('none');
            project.querySelector('.projectDescription').classList.add('none');

        }
        );
    }
);


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const statusDiv = document.getElementById('statusMessage');

    if (!form) return; 

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправляем...';
        const formData = new FormData(form); 

        fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.ok) {
                statusDiv.className = 'success';
                statusDiv.textContent = 'Спасибо! Сообщение отправлено.';
                form.reset(); 
            } else {
                throw data; 
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            statusDiv.className = 'error';
            
            if (error.message === 'Failed to fetch') {
                statusDiv.textContent = 'Ошибка сети. Проверьте интернет-соединение.';
            } else {
                statusDiv.textContent = 'Что-то пошло не так. Попробуйте позже.';
            }
        })
        .finally(() => {
            setTimeout(() => {
                statusDiv.textContent = '';
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 2000);
        });
    });
});