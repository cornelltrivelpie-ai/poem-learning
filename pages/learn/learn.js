const poems = require('../../../data/poems.js');
const { getOpenid, getLearningRecords, saveLearningRecord } = require('../../../utils/storage.js');

Page({
  data: {
    poems: [],
    learnedIds: []
  },

  onLoad() {
    this.setData({ poems });
    this.getLearnedIds();
  },

  async getLearnedIds() {
    try {
      const openid = getOpenid();
      if (!openid) {
        return;
      }

      const records = getLearningRecords();
      const learnedIds = records.map(r => r.poemId);

      this.setData({ learnedIds });
    } catch (err) {
      console.error('获取学习记录失败', err);
    }
  },

  async startLearn(e) {
    const openid = getOpenid();
    const id = e.currentTarget.dataset.id;

    if (!openid) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }

    try {
      const db = wx.cloud.database();

      const existRes = await db.collection('learning_records')
        .where({
          _openid: openid,
          poemId: id
        })
        .get();

      if (existRes.data.length > 0) {
        wx.showToast({
          title: '这首诗已经在学习了',
          icon: 'none'
        });
        return;
      }

      await db.collection('learning_records').add({
        _openid: openid,
        poemId: id,
        lastReviewTime: db.serverDate(),
        nextReviewIndex: 0,
        reviewCount: 1,
        createTime: db.serverDate()
      });

      wx.showToast({
        title: '开始学习',
        icon: 'success'
      });

      wx.navigateTo({
        url: `/pages/detail/detail?id=${id}`
      });
    } catch (err) {
      console.error('开始学习失败', err);
      wx.showToast({
        title: '操作失败',
        icon: 'none'
      });
    }
  }
});
