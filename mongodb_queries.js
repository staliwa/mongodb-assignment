[
  {
    $match: {
      in_stock: true,
      published_year: {
        $gt: 2010
      }
    }
  },
  {
    $project: {
      title: 1,
      author: 1,
      price: 1,
      _id: 0
    }
  },
  {
    $sort: {
      price: 1
    }
  },
  {
    $limit: 5
  },
  {
    $skip: 0
  }
]
