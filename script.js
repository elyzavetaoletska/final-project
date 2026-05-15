const slider = document.getElementById('timeline-slider');
const sceneDate = document.getElementById('scene-date');
const sceneHeadline = document.getElementById('scene-headline');
const sceneImage = document.getElementById('scene-image');
const sceneDescription = document.getElementById('scene-description');

const timelineData = [
    {
        date: "2021",
        headline: "Exploring the World",
        image: "image1.jpg",
        description: "I explored the world together with my family, embracing new cultures and experiences."
    },
    {
        date: "2022",
        headline: "A New Chapter Abroad",
        image: "image2.jpg",
        description: "Moving to another country was challenging, but I learned so much and improved my Polish language skills."
    },
    {
        date: "2023",
        headline: "Returning Home",
        image: "image3.jpg",
        description: "I returned to Ukraine and focused on my education and self-discovery during a pivotal time."
    },
    {
        date: "2024",
        headline: "Graduation and AUK",
        image: "image4.jpg",
        description: "I am finishing 11th grade, practicing my English, and preparing to join American University Kyiv."
    },
    {
        date: "2025",
        headline: "University Life Begins",
        image: "image5.jpg",
        description: "I am officially a university student! I'm meeting new friends and exploring exciting new hobbies."
    },
    {
        date: "2026",
        headline: "The Journey Continues",
        image: "image6.jpg",
        description: "Finishing my second year of university and looking forward to a well-deserved summer break."
    }
];

slider.addEventListener('input', () => {
    const index = slider.value;
    const data = timelineData[index];

    sceneDate.innerHTML = `<i>${data.date}</i>`;
    sceneHeadline.textContent = data.headline;
    sceneImage.src = data.image;
    sceneDescription.textContent = data.description;
});