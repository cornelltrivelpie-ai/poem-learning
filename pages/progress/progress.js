const poems = require('../../data/poems.js');
const { getLearningRecords } = require('../../utils/storage.js');

Page({
  data: {
    learnedCount: 0,
    records: []
  },

  onLoad() {
    this.loadProgress();
  },

  loadProgress() {
    const records = getLearningRecords();
    const learnedCount = records.length;

    // 格式化记录日期
    const formattedRecords = records.map(r => {
      const poem = poems.find(p => p.id === r.poemId);
      return {
        id: r.poemId,
        title: poem ? poem.title : '未知古诗',
        dateStr: this.formatDate(r.lastReviewTime || r.createdAt)
      };
    }).sort((a, b) => b.id - a.id);

    this.setData({
      learnedCount,
      records: formattedRecords
    });
  },

  formatDate(timestamp) {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }
});
