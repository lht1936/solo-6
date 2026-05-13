const app = getApp();

Page({
  data: {
    hotList: [],
    loading: true
  },

  onLoad() {
    this.fetchHotSearch();
  },

  onPullDownRefresh() {
    this.fetchHotSearch(() => {
      wx.stopPullDownRefresh();
    });
  },

  fetchHotSearch(callback) {
    wx.showLoading({
      title: '加载中...'
    });

    wx.request({
      url: `${app.globalData.baseUrl}/api/weibo-hotsearch`,
      method: 'GET',
      success: (res) => {
        if (res.data.success) {
          this.setData({
            hotList: res.data.data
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
        if (callback) callback();
      }
    });
  },

  goToPosts(e) {
    const title = e.currentTarget.dataset.title;
    wx.navigateTo({
      url: `/pages/posts/posts?keyword=${encodeURIComponent(title)}`
    });
  }
});
