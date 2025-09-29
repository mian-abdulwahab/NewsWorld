import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    country: "us",
    category: "general",
    pageSize: 8,
  };
  static propTypes = {
    country: PropTypes.string,
    category: PropTypes.string,
    pageSize: PropTypes.number,
  };
  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
      hasMore: true,
    };
    document.title = `NewsWorld - ${
      this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)
    }`;
  }
  async updateNews() {
  this.props.setProgress(10);
  let url = `https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
  this.setState({ loading: true });
  try {
    let response = await fetch(url);


    if (!response.ok) {
      if (response.status === 429) {
        alert("Daily API limit reached. Please try again tomorrow.");
        this.setState({ loading: false, hasMore: false }); // stop loader
      } else {
        alert(`Error fetching news: ${response.statusText}`);
      }
      this.setState({ loading: false });
      return;
    }
    this.props.setProgress(30);
    let parsedData = await response.json();
    this.props.setProgress(70);
    let articles = parsedData.articles || [];
    this.setState({
      articles: articles,
      totalResults: parsedData.totalResults || 0,
      loading: false,
      hasMore: articles.length > 0 && articles.length < (parsedData.totalResults || 0),
    });
    this.props.setProgress(100);
  } catch (error) {
    console.error(error);
    this.setState({ loading: false, hasMore: false });
  }
}

  async componentDidMount() {
    this.updateNews();
    // let url = `https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=168f07ebf39d4907b7f802fdfe23f84c&page=1&pageSize=${this.props.pageSize}`;
    // this.setState({ loading: true });
    // let data = await fetch(url);
    // let parsedData = await data.json();
    // this.setState({
    //   articles: parsedData.articles,
    //   totalResults: parsedData.totalResults,
    //   loading: false,
    // });
  }
  // handlePrevClick = async () => {
  //   // let url = `https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=168f07ebf39d4907b7f802fdfe23f84c&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
  //   // this.setState({ loading: true });
  //   // let data = await fetch(url);
  //   // let parsedData = await data.json();
  //   // this.setState({
  //   //     page: this.state.page - 1,
  //   //     articles: parsedData.articles,
  //   //     loading: false
  //   // });
  //   this.setState({ page: this.state.page - 1 });
  //   this.updateNews();
  // };
  // handleNextClick = async () => {
  //   // if (this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)) {
  //   // } else {
  //   //   let url = `https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=168f07ebf39d4907b7f802fdfe23f84c&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
  //   //   this.setState({ loading: true });
  //   //   let data = await fetch(url);
  //   //   let parsedData = await data.json();
  //   //   this.setState({
  //   //     page: this.state.page + 1,
  //   //     articles: parsedData.articles,
  //   //     loading: false,
  //   //   });
  //   // }
  //   this.setState({ page: this.state.page + 1 });
  //   this.updateNews();
  // };
  fetchMoreData = async () => {
    let nextPage = this.state.page + 1; // calculate next page
    this.setState({ page: nextPage });
    let url = `https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    let newArticles = parsedData.articles || [];
    this.setState({
      articles: this.state.articles.concat(newArticles),
      totalResults: parsedData.totalResults || 0,
      hasMore:
        newArticles.length > 0 &&
        this.state.articles.length + newArticles.length <
          (parsedData.totalResults || 0),
    });
  };
  render() {
    //     console.log("Articles:", this.state.articles.length);
    // console.log("Total Results:", this.state.totalResults);

    return (
      <>
        <h1 className="text-center" style={{ margin: "30px 0", marginTop: "90px" }}>
          NewsWorld - Top{" "}
          {this.props.category.charAt(0).toUpperCase() +
            this.props.category.slice(1)}{" "}
          Headlines
        </h1>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.articles.length} //This is important field to render the next data
          next={this.fetchMoreData}
          hasMore={this.state.hasMore}
          loader={!this.state.loading && <Spinner />}
        >
          <div className="container my-3">
            <div className="row my-3">
              {!this.state.loading &&
                this.state.articles.map((element) => {
                  return (
                    <div className="col-md-4 my-2" key={element.url}>
                      <NewsItem
                        title={element.title ? element.title.slice(0, 45) : ""}
                        description={
                          element.description
                            ? element.description.slice(0, 88) + "..."
                            : ""
                        }
                        imageUrl={element.urlToImage}
                        newsUrl={element.url}
                        author={element.author}
                        date={element.publishedAt}
                        source={element.source.name}
                      />
                    </div>
                  );
                })}
            </div>
          </div>
        </InfiniteScroll>
        {/* <div className="my-3 d-flex justify-content-between">
          <button
            disabled={this.state.page <= 1}
            onClick={this.handlePrevClick}
            className="btn btn-primary"
          >
            &larr; Previous
          </button>
          <button
            disabled={
              this.state.page + 1 >
              Math.ceil(this.state.totalResults / this.props.pageSize)
            }
            onClick={this.handleNextClick}
            className="btn btn-primary"
          >
            Next &rarr;
          </button>
        </div> */}
      </>
    );
  }
}

export default News;
