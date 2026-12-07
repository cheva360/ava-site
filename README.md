# A5
## Authors
Names: Sebastian Magana, Khang Vu

Emails: sebasam3@uci.edu, khangnv@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Astro


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
To view the site, you can run one of several commands in the project's root directory. Both will preview the project locally:
    1. ```npm run build``` then ```npm run preview```
    2. OR ```npm run dev``` to view without building, but in development mode


3. How long, in hours, did it take you to complete this assignment?



4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
    - https://stackoverflow.com/questions/23307051/keep-footer-at-bottom-but-not-sticky
    - https://www.w3schools.com/howto/howto_js_slideshow.asp



5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

*/10
- */1 Styling
- */1 Re-used Component
- */1 Multiple pages
- */2 Interactivity
- */3 Advanced feature
- */2 Use of design/ accessibility principle (1 base + 1 bonus)
- */2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.



### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
We have a header and footer present on every page, along with a 'base layout' that houses both (so that we could just add page content to this layout, instead of adding the header/footer components to each page). We also made a carousel component to browse through the gameplay images.


9. pages.
For this website, we have a home page with the primary information about the game, along with a page about the team behind it.


10. interactive feature(s).



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
We **fetched data from a public API**, specifically Steam's appdetails API. By parsing the return JSON, we were able to retrieve gameplay screenshots from the official Steam page and display them on our website (as well as stay updated if they ever change). This allows for users to quickly see the game's content without leaving the site, serving our purpose of being an informational page.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
