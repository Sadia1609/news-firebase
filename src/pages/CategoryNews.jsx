import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../components/NewsCard';

const CategoryNews = () => {
    const {id} = useParams(); //useParams hook for fetching data id base, and  this destructuring data comes from router category/:id which is a string value
    const data = useLoaderData(); //category data load using useLoaderData hook

    const [categoryNews, setCategoryNews] = useState([]); //to show data State(how much data) in ui

    //data filtered category's id base, click category, show that id's all category list
   useEffect(()=>{

    if(id == "0") {
        setCategoryNews(data); //id = 0, show all data
        return;
    } else if(id == "1"){
        const filteredNews = data.filter(news => news.others.is_today_pick == true);
        setCategoryNews(filteredNews) //id = 1, show only todays news from news.json data
    }else{
            const filteredNews = data.filter(news => news.category_id == id);
    console.log(filteredNews)

    setCategoryNews(filteredNews)//for others data show data id's category
    }

   },[data, id])
    return (
        <div>
        <h2 className='font-bold mb-5'>  Total <span className='text-secondary'>{categoryNews.length}</span> News Found</h2>


            {/* news card , from news card file*/}
        <div className='grid grid-cols-1 gap-5'>
            {
                categoryNews.map(news=> <NewsCard key={news.id} news={news}></NewsCard>)
            }
        </div>
        </div>
    );
};

export default CategoryNews;