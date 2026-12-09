import React,{useState,useEffect} from 'react'

export default function News() 
{

    let [newsData,setNewsData] = useState([]);

    async function getNewsData()
    {
        console.log("Calling News")
        let res = await fetch("https://newsapi.org/v2/everything?q=India&sortBy=publishedAt&apiKey=20fd56da8c1247de82856d2fd80b1211");
        res = await res.json();
        setNewsData(res.articles);
        console.log(res.articles)
    }

    useEffect(()=>{
        getNewsData();
    },[])

  return (
    <div>
        <div id="heading">
            <h2>News App</h2>
        </div>
        <div id="container">
            {
                newsData.map((news)=>(
                    <div className='newsCard' >
                        <img src={news.urlToImage} alt={news.title} />
                        <h3>{news.title}</h3>
                        <p>
                            {news.description}
                        </p>
                    </div>
                ))
            }
        </div>
    </div>
  )
}
