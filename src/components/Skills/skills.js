import React from 'react';
import './skills.css';
import UIDesign from '../../assets/ui-design.png';
import WebDesign from '../../assets/website-design.png';
import AppDesign from '../../assets/app-design.png';


const skills = ()=> {
    return (
        <section id='skills'>
            <span className='skillTitle'>What I do</span><br></br>
            <span className='skillDesc'>I am a skilled and passionate web desinger with experience in desinging Websites</span>

            <div className='skillBars'>
                <div className='skillBar'>
                    <img src={UIDesign} alt='UIDesign' className='skillBarImg' />
                    <div className='skillBarText'>
                        <h2>UI/UX Design</h2>
                        <p>This demo text can be changed while making the production ready website</p>

                    </div>
                </div>

                <div className='skillBar'>
                    <img src={WebDesign} alt='UIDesign' className='skillBarImg' />
                    <div className='skillBarText'>
                        <h2>UI/UX Design</h2>
                        <p>This demo text can be changed while making the production ready website</p>

                    </div>
                </div>

             
                     <div className='skillBar'>
                    <img src={AppDesign} alt='UIDesign' className='skillBarImg' />
                    <div className='skillBarText'>
                        <h2>UI/UX Design</h2>
                        <p>This demo text can be changed while making the production ready website</p>

                    </div>
                </div>

                </div>

        </section>
    )
}

export default skills;