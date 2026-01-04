function createHomePage() {
    const content = document.getElementById('content');

    // Clear existing content
    content.innerHTML = '';

    //Create image
    const img = document.createElement('img');
    img.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800';
    //img.src = 'https://images.unsplash.com/photo-1555992336-03a23c4f1b5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60';
    img.alt = 'Restaurant Image';

    //Create heading
    const heading = document.createElement('h1');
    heading.textContent = 'Welcome to Our Restaurant';

    //Create paragraph
    const paragraph = document.createElement('p');
    paragraph.textContent = 'Experience the finest dining in town. Our chefs prepare delicious meals with fresh, locally-sourced ingredients.';

    //Append elements to content
    content.appendChild(img);
    content.appendChild(heading);
    content.appendChild(paragraph);
}

export default createHomePage;
