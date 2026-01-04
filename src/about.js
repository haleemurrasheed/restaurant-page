function createAboutPage() {
    const content = document.getElementById('content');
    
    // Clear existing content
    content.innerHTML = '';

    // Create heading
    const heading = document.createElement('h1');
    heading.textContent = 'About Us';

    // Create paragraph
    const paragraph = document.createElement('p');
    paragraph.textContent = 'Founded in 2020, our restaurant has been serving the community with passion and dedication. We believe in using only the freshest ingredients and traditional cooking methods.';

    // Create contact info
    const contactHeading = document.createElement('h2');
    contactHeading.textContent = 'Contact Information';

    // Create contact details
    const contactInfo = document.createElement('div');
    contactInfo.className = 'contact-info';

    const phone = document.createElement('p');
    phone.innerHTML = '<strong>Phone:</strong> (123) 456-7890';
    
    const email = document.createElement('p');
    email.innerHTML = '<strong>Email:</strong> info@restaurant.com';

    const address = document.createElement('p');
    address.innerHTML = '<strong>Address:</strong> 123 Foodie Lane, Flavor Town, FT 45678';  
    
    const hours = document.createElement('p');
    hours.innerHTML = '<strong>Hours:</strong> Mon-Sun: 11am - 10pm';

    // Append contact details to contact info
    contactInfo.appendChild(phone);
    contactInfo.appendChild(email);
    contactInfo.appendChild(address);
    contactInfo.appendChild(hours);

    // Append all elements to content
    content.appendChild(heading);
    content.appendChild(paragraph);
    content.appendChild(contactHeading);
    content.appendChild(contactInfo);
}

export default createAboutPage;