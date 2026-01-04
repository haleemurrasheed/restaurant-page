function createMenuPage() {
    const content = document.getElementById('content');

    // Clear existing content
    content.innerHTML = '';

    // Create heading
    const heading = document.createElement('h1');
    heading.textContent = 'Our Menu';

    // Create menu items container
    const menuContainer = document.createElement('div');
    menuContainer.className = 'menu-container';

    // Create menu Items
    const menuItems = [
        {
            name: 'Margherita Pizza',
            price: '$12.99',    
            description: 'Classic pizza with fresh tomatoes, mozzarella cheese, and basil.'
        },
        {
            name: 'Caesar Salad',
            price: '$8.99',
            description: 'Crisp romaine lettuce with Caesar dressing, croutons, and Parmesan cheese.'          
        },
        {
            name: 'Grilled Salmon',
            price: '$18.99',
            description: 'Fresh salmon fillet grilled to perfection, served with seasonal vegetables.'
            
        },
        {
            name: 'Ribeye Steak',
            price: '$24.99',
            description: 'Juicy ribeye steak cooked to your liking, served with mashed potatoes and asparagus.'
            
        },
        {
            name: 'Chocolate Lava Cake',
            price: '$6.99',
            description: 'Warm chocolate cake with a gooey molten center, served with vanilla ice cream.'
            
        }
    ];

    // Append menu items to container
    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';

        const itemName = document.createElement('h3');
        itemName.textContent = item.name;

        const itemDescription = document.createElement('p');
        itemDescription.textContent = item.description;

        const itemPrice = document.createElement('span');
        itemPrice.className = 'price';
        itemPrice.textContent = item.price;

        menuItem.appendChild(itemName);
        menuItem.appendChild(itemPrice);
        menuItem.appendChild(itemDescription);
        menuContainer.appendChild(menuItem);

    });
    // Append elements to content
    content.appendChild(heading);
    content.appendChild(menuContainer);
}

export default createMenuPage;
