import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className='about-img' />
        <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nuturing Tomorrow's Leaders Today</h2>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolores est temporibus tempore architecto vero nostrum dolor eum esse, deleniti facere asperiores autem odit, recusandae, rem nam repudiandae? Magnam, blanditiis eligendi?</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nisi aspernatur deserunt ea. Libero rem repellat deserunt iure, laborum sunt placeat, nihil atque, ex autem incidunt nobis dolorum doloremque! Illo, voluptas!</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi perferendis aut inventore aliquam atque, nihil sequi fugit doloremque! Voluptas odit tenetur perferendis, voluptate nihil in nam necessitatibus nemo labore voluptatem.</p>
      </div>
    </div>
  )
}

export default About
