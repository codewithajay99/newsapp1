import React, { Component } from 'react'
  import InfiniteScroll from 'react-infinite-scroll-component';

import NewsItem from './NewsItem'

export default class Home extends Component {


  constructor(){
    super()
    this.state={
      articles:[],
      totalResults:0,
      page:1



    }
  }

async getAPIData(){
  let response=await fetch(`https://newsapi.org/v2/everything?q=${this.props.q}&language=${this.props.language}&page=1&pageSize=24&sortBy=publishedAt&apiKey=947f75f3987f4d1b8b0af0e73c099506`)

  response=await response.json()
  if(response.status==='ok'){
    this.setState(
      {
        articles:response.articles,
    totalResults:response.totalResults
      }
    )
  }
}

fetchData=async ()=>{

  this.setState({page:this.state.page+1})
let response=await fetch(`https://newsapi.org/v2/everything?q=${this.props.q}&language=${this.props.language}&page=${this.props.page}&pageSize=24&sortBy=publishedAt&apiKey=947f75f3987f4d1b8b0af0e73c099506`)

  response=await response.json()
  if(response.status==='ok'){
    this.setState(
      {
        articles:this.state.articles.concat(response.articles),
    
      }
    )
  }

}
componentDidMount(){
  this.getAPIData()
}
componentDidUpdate(oldProps){
  console.log("cancle")
 if(oldProps !== this.props)
   this.getAPIData()
  
}

  render() {
    return (
      <>

<div className="container-fluid">
        <h5 className=' text-capitalize background text-light mt-1 p-2 text-center'>{this.props.q} Articles</h5>

<InfiniteScroll
  dataLength={this.state.articles.length} //This is important field to render the next data
  next={this.fetchData}
  hasMore={this.state.articles.length<this.state.totalResults}
  loader={
<div className='text-center my-5'>
  <div className="spinner-border" role="status">
  <span className="visually-hidden">Loading...</span>
</div>
</div>

  }>
  

<div className="row">
  {
    this.state.articles.map((item,index)=>{
return <NewsItem

key={index}
title={item.title}
description={item.description}
url={item.url}
pic={item.urlToImage}
date={item.publishedAt}
source={item.source?.name}


/>
    })
  }
</div>
</InfiniteScroll>
</div>
      </>
    )
  }
}
