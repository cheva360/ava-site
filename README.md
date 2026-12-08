# A5
## Authors
Names: Sebastian Magana, Khang Vu

Emails: sebasam3@uci.edu, khangnv@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?

Astro


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

The website is up on a public domain: https://aivsartistsgame.com/

Otherwise, to view the site, you can run one of several commands in the project's root directory. Both will preview the project locally:
    1. ```npm run build``` then ```npm run preview```
    2. OR ```npm run dev``` to view without building, but in development mode


3. How long, in hours, did it take you to complete this assignment?
10


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
    - https://stackoverflow.com/questions/23307051/keep-footer-at-bottom-but-not-sticky
    - https://www.w3schools.com/howto/howto_js_slideshow.asp
    - https://steamapi.xpaw.me/
    - https://docs.astro.build/en/reference/astro-syntax/#dynamic-html
    - https://docs.astro.build/en/guides/client-side-scripts/
    - https://docs.astro.build/en/basics/astro-components/


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

Zoya McDonnell (team lead of the game for which we built the website) on thoughts and feedback.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 2/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

This was the most heavily styled site of all the assignments we worked on, using a custom svg objects for icons, text art to give the custom shadows and weight, as well as background webp images. There is also the background player that plays the trailer custom edited for the site, that fades into the svg halftone background. Seeing as the svgs were very complicated and big in size, I kept it to only the text and converted all the other assets into webp to keep the site lighter. I also decided to go the extra mile in publishing the site on a custom domain.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

We have a header and footer present on every page, along with a 'base layout' that houses both (so that we could just add page content to this layout, instead of adding the header/footer components to each page). We also made a carousel component to browse through the gameplay images.


9. pages.

For this website, we have a home page with the primary information about the game, along with a page about the team behind it, categorized by their departments.


10. interactive feature(s).

We implemented a navigation island at the top right to switch between the home and team pages. We also implemented a carousel that fetches gameplay screenshots from the Steam API and allows users, and allows us to dynamically update the site with current up to date screenshots without having to manually update the site. There is also a big wishlist now sticky button that links to the Steam page for the game.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

We **fetched data from a public API**, specifically Steam's appdetails API. By parsing the return JSON, we were able to retrieve gameplay screenshots from the official Steam page and display them on our website (as well as stay updated if they ever change). This allows for users to quickly see the game's content without leaving the site, serving our purpose of being an informational page.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

While the design was at the forefront of the design, accesibility was also a priority. When I was making the design, I specifically made higher contrast versions of all the AVA promo assets we currently had, and imported the text art svgs as objects so they could still be read by screen readers / highlighted. Making all the promotional art and assets high contrast both made it more pleasing to read, as well as more accessible. The website is also made to be responsive, displaying information readably on both desktop and mobile.
