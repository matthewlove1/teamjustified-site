MIXMAN.register({ id: "v04", name: "TV Channel Surfer",
  shellWhat: "The whole site is a big wall TV and every section is its own channel; flip channels with the on-screen remote, through static and a rolling picture.",
  sections: {
    home: { root: "#ch1", show: "document.querySelector('.rb[data-ch=\"1\"]').click()", label: "Channel 1 commercial", what: "Channel 1 plays her commercial big the moment the TV powers on, with her name and badges beside it.", elements: ["v04-hero"], wait: 900 },
    why: { root: "#ch2", show: "document.querySelector('.rb[data-ch=\"2\"]').click()", label: "Documentary captions", what: "Why DSU plays like a documentary: a slowly zooming photo with lower-third captions telling the story one line at a time.", elements: ["v04-story"], wait: 900 },
    services: { root: "#ch3", show: "document.querySelector('.rb[data-ch=\"3\"]').click()", label: "TV listings guide", what: "The six services laid out like a TV channel guide; each row is a service and a preview box shows the full details.", elements: ["v04-services"], wait: 900 },
    about: { root: "#ch4", show: "document.querySelector('.rb[data-ch=\"4\"]').click()", label: "Biography documentary", what: "Stauncy's story told as a biography channel, with a zooming photo and lower-third captions one line at a time.", elements: ["v04-story"], wait: 900 },
    reviews: { root: "#ch5", show: "document.querySelector('.rb[data-ch=\"5\"]').click()", label: "Talk-show reviews", what: "One featured review on the anchor desk with a name caption, while every review crawls along a ticker you can tap.", elements: ["v04-reviews"], wait: 900 },
    faq: { root: "#ch6", show: "document.querySelector('.rb[data-ch=\"6\"]').click()", label: "Game-show FAQ board", what: "Questions sit on a game-show board by category; pick a tile and the answer is revealed.", elements: ["v04-faq"], wait: 900 },
    quote: { root: "#ch7", show: "document.querySelector('.rb[data-ch=\"7\"]').click()", label: "Call Now hotline", what: "The quote channel styled like an infomercial with a big CALL NOW phone button, a starburst and the form.", elements: ["v04-quote"], wait: 900 },
    contact: { root: "#ch7", show: "document.querySelector('.rb[data-ch=\"7\"]').click()", label: "Call Now hotline", what: "The quote channel styled like an infomercial with a big CALL NOW phone button, a starburst and the form.", elements: ["v04-quote"], wait: 900 }
  }
});
