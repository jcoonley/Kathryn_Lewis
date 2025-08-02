document.addEventListener('DOMContentLoaded', function() {
    // Find all collapsible headers
    const collapsibleHeaders = document.querySelectorAll('.collapsible-header');
    
    collapsibleHeaders.forEach(header => {
        // Get or create icon element
        let icon = header.querySelector('.fas');
        if (!icon) {
            icon = document.createElement('i');
            // Start with right-facing arrow (collapsed state)
            icon.className = 'fas fa-chevron-right';
            header.appendChild(icon);
        } else {
            // Reset all icons to right-facing arrow (collapsed state)
            icon.className = 'fas fa-chevron-right';
        }
        
        // Set initial state (collapsed by default)
        const content = header.nextElementSibling;
        if (content && content.classList.contains('collapsible-content')) {
            content.classList.remove('open');
            header.classList.remove('active');
        }
        
        // Add click event listener
        header.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Toggle icon between right and down arrows
            const icon = this.querySelector('.fas');
            if (icon) {
                if (icon.classList.contains('fa-chevron-right')) {
                    icon.classList.remove('fa-chevron-right');
                    icon.classList.add('fa-chevron-down');
                } else {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-right');
                }
            }
            
            // Toggle content visibility
            const content = this.nextElementSibling;
            if (content && content.classList.contains('collapsible-content')) {
                content.classList.toggle('open');
            }
        });
    });
});
