import React, { useRef } from 'react';
import './contact.css';
import Walmart from '../../assets/walmart.png';
import Adobe from '../../assets/Adobe.png';
import Microsoft from '../../assets/microsoft.png';
import Facebook from '../../assets/facebook.png';
import FacebookIcon from '../../assets/Facebook1.png'
import TwitterIcon from '../../assets/twitter.png'
import YouTubeIcon from '../../assets/Youtube.png'
import Instagram from '../../assets/Instagram.png'
import emailjs from '@emailjs/browser';

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
       
        e.preventDefault();

        emailjs.sendForm('service_gr1igwg', 'template_0h4wamc', form.current, {
            publicKey: 'K2zEsa-5pr9R0GKgz',
        })
            .then((result) => {

                console.log(result.text);
                e.target.reset();
                alert('Email sent!');
            }, (error) => {
                console.log(error.text);
            });

    };
    return (
        <section id='contactPage'>
            <div id='clients'>
                <h1 className='contactPageTitle'>My clients</h1>
                <p className='clientDesc'>
                    I have had the opportunity to work with a diversee group of companies.
                    some of the notable companies i have worked with includes
                </p>
                <div className='clientImgs'>
                    <img src={Walmart} alt="" className='clientImg' />
                    <img src={Adobe} alt="" className='clientImg' />
                    <img src={Microsoft} alt="" className='clientImg' />
                    <img src={Facebook} alt="" className='clientImg' />
                </div>

            </div>

            <div id='contact'>
                <h1 className='contactPageTitle'>Contact Me</h1>
                <span className='contectDesc'>Please fill out the form below to discuss any work opportunities.</span>
                <form className='contactForm' ref={form} onSubmit={sendEmail}>
                    <input type='text' className='name' placeholder='Your Name' name='your_name' />
                    <input type='email' className='email' placeholder='Your Email' name='your_email'/>
                    <textarea className='msg' name='message' rows='5'></textarea>
                    <button type='submit' value='Send' className='submitBtn'>Submit</button>
                    <div className='links'>
                        <img src={FacebookIcon} alt='Facebook' className='link' />
                        <img src={TwitterIcon} alt='twitter' className='link' />
                        <img src={YouTubeIcon} alt='Youtube' className='link' />
                        <img src={Instagram} alt='Instagram' className='link' />
                    </div>
                </form>

            </div>



        </section>
    )
}

export default Contact;