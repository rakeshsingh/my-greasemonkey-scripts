// ==UserScript==
// @name        Twitter Account Location Displayer
// @namespace   Violentmonkey Scripts
// @match       https://twitter.com/*
// @match       https://x.com/*
// @grant       none
// @version     1.0
// @author      Gemini
// @description Displays the location of a Twitter/X account on their profile page.
// ==/UserScript==

(function() {
    'use strict';

    // Function to find and display the location
    const displayLocation = () => {
        // Check if we are on a profile page (looking for the user bio/header area)
        const userDescription = document.querySelector('[data-testid="UserProfileHeader_Items"]');

        if (userDescription && !document.getElementById('gm-location-display')) {
            // Twitter usually stores location in a specific span with a data-testid
            const locationSpan = document.querySelector('[data-testid="UserProfileHeader_Items"] [data-testid="UserLocation"]');

            if (locationSpan) {
                const locationText = locationSpan.innerText;

                // Create a small UI element to highlight the location
                const displayDiv = document.createElement('div');
                displayDiv.id = 'gm-location-display';
                displayDiv.style.padding = '10px';
                displayDiv.style.margin = '10px 0';
                displayDiv.style.backgroundColor = 'rgba(29, 155, 240, 0.1)';
                displayDiv.style.border = '1px solid #1d9bf0';
                displayDiv.style.borderRadius = '15px';
                displayDiv.style.color = '#1d9bf0';
                displayDiv.style.fontWeight = 'bold';
                displayDiv.innerHTML = `📍 Account Location: ${locationText}`;

                // Insert it at the top of the header items
                userDescription.prepend(displayDiv);
            }
        }
    };

    // Run the script periodically to account for Twitter's Single Page App (SPA) navigation
    const observer = new MutationObserver(() => {
        displayLocation();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
