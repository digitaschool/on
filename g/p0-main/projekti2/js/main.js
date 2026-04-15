const newsData = [
    {
        category: "Political",
        time: "3 Hours ago",
        title: "The White House said the temporary halt would be a first step ahead...",
        image: "img/Capture (1).PNG", 
        desc: "Trump suggests Ukraine’s largest nuclear plant is on the line in talks with Putin..."
    },
    {
        category: "Political",
        time: "2 Hours ago",
        title: "CNN speaks to Russian philosopher referred to as ‘Putin’s brain’ on...",
        image: "img/p1.png",
        desc: "Prominent Russian philosopher and political theorist Alexander Dugin has told CNN..."
    },
    {
        category: "World",
        time: "2 Hours ago",
        title: "Russia’s Black Sea strategy is key to understanding the war in Ukraine.",
        image: "img/p3.png",
        desc: "From Russia’s 2008 war in Georgia to its annexation of Crimea in 2014..."
    },
    {
        category: "World",
        time: "2 Hours ago",
        title: "NASA astronauts are returning home after an unexpected stay...",
        image: "img/p0.png",
        desc: "There’s been broad speculation and intrigue regarding the plans for Williams..."
    }
];

const container = document.getElementById('newsGrid');

if(container) {
    container.innerHTML = newsData.map(news => `
        <div class="col-md-3 mb-4">
            <div class="news-card">
                <img src="${news.image}" class="img-fluid" style="border-radius: 20px; height: 350px; object-fit: cover; width: 100%;">
                
                <p class="mt-3" style="color: #cc0000; font-weight: bold; margin-bottom: 5px;">
                    ${news.category} <span style="color: #666; font-weight: normal;">• ${news.time}</span>
                </p>
                
                <h5 style="font-weight: 800; line-height: 1.2;">${news.title}</h5>
                
                <p style="font-size: 0.9rem; color: #444;">${news.desc}</p>

                <a href="#" class="btn btn-primary" style="background-color: #5078a3; border: none; border-radius: 5px; padding: 5px 15px;">Read more...</a>
            </div>
        </div>
    `).join('');
}

var home = document.getElementById("home");

if(home = display){
    display=block
}else{
    hide
}