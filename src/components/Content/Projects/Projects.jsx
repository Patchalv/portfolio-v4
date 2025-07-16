import { useState } from "react";
import { Link } from "react-router-dom";
import eatThirtyPlants from '../../../images/featuredProjects/eat-thirty-plants.jpg';
import jammming from '../../../images/featuredProjects/jammming.jpg';
import vote from '../../../images/featuredProjects/vote-to-play.jpg';
import FeatProjectCard from "./FeaturedProjects/FeatProjectCard";
import './Projects.css';


function Projects() {

    const [ projectHover, setProjectHover] = useState(false);

    function onMouseEnter() {
        setProjectHover(true);
    }
    
    function onMouseLeave() {
        setProjectHover(false);
    }

  return (
    
    <section
        data-section
        id="projects"
        className="projects-container"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
    >
        <h2>Projects</h2>
        <FeatProjectCard hovered={projectHover} name={'Eat Thirty Plants'} description={'Eat Thirty Plants is a mobile app that allows users to log and track their plant intake daily with the ultimate goal of eating 30 plants a weeks. It is available on the App Store and Google Play.'} tags={["React Native", "TypeScript", "Expo", "Supabase", "Authentication"]} linkLive={'https://www.eatthirtyplants.com'} image={eatThirtyPlants} /> 

        <FeatProjectCard hovered={projectHover} name={'Vote to Play'} description={'Can´t decide what to play tonight? I´ve got you! I developed a game selection application that helps users vote for what game to play. Implemented a drag and drop interface for organizing a personalized game queue, with a backend algorithm calculating the ideal game.'} tags={['Next JS', 'Redux', 'React', 'Material-UI', 'DnD Kit']} linkLive={'https://vote-game-five.vercel.app/'} linkGithub={'https://github.com/Patchalv/vote-game-app-v6'} image={vote} /> 

        <FeatProjectCard hovered={projectHover} name={'Jamming Spotify Playlist Creator'} description={'I crafted the Jamming Spotify Playlist Creator using React, interfacing seamlessly with the Spotify API. This dynamic web application enables users to effortlessly search for songs, curate personalized playlists, and seamlessly save them to their individual Spotify accounts.'} tags={['React', 'Spotify API', 'Netlify']} linkLive={'https://jammming-v3.netlify.app/'} linkGithub={'https://github.com/Patchalv/Jammming'} image={jammming} /> 

        <Link to='/archive' className='resume-link' href=''>View Full Project Archive</Link><i className="fa-solid fa-arrow-right"></i>   
        
    </section>
  )
}

export default Projects