import React from 'react';
import Loading from '../Loading/Loading';
import Banner from '../Bannar/Banner';
import WorksCard from '../WorksCard/WorksCard';
import OurServices from '../OurServise/Ourservice';
import Band from '../Swiper/Band';
import Review from './Reviews/Review';




const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <Band></Band>
           <WorksCard></WorksCard>
           <OurServices></OurServices>
           <Review></Review>
         
        </div>
    );
};

export default Home;