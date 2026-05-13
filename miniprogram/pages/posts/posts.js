const app = getApp();

Page({
  data: {
    keyword: '',
    posts: [],
    loading: true
  },

  onLoad(options) {
    const keyword = decodeURIComponent(options.keyword || '');
    this.setData({ keyword });
    this.fetchPosts(keyword);
  },

  fetchPosts(keyword) {
    wx.showLoading({
      title: '加载中...'
    });

    wx.request({
      url: `${app.globalData.baseUrl}/api/xiaohongshu`,
      method: 'GET',
      data: { keyword },
      success: (res) => {
        if (res.data.success) {
          this.setData({
            posts: res.data.data
          });
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        });
      },
      complete: () => {
        wx.hideLoading();
        this.setData({ loading: false });
      }
    });
  }
});
