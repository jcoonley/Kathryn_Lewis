document.addEventListener('DOMContentLoaded', function() {
    // Find all collapsible headers
    const collapsibleHeaders = document.querySelectorAll('.collapsible-header');
    
    collapsibleHeaders.forEach(header => {
        // Add down caret icon to each header if it doesn't already have one
        if (!header.querySelector('.fa-chevron-down')) {
            const icon = document.createElement('i');
            icon.className = 'fas fa-chevron-down';
            header.appendChild(icon);
        }
        
        // Set initial state (expanded)
        const content = header.nextElementSibling;
        if (content && content.classList.contains('collapsible-content')) {
            content.classList.add('open');
        }
        
        // Add click event listener
        header.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            if (content && content.classList.contains('collapsible-content')) {
                content.classList.toggle('open');
            }
        });
    });
});
