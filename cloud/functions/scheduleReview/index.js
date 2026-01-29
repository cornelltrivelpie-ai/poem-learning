const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const db = cloud.database();
  
  try {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayStartMs = todayStart.getTime();
    
    const recordsRes = await db.collection('learning_records')
      .where({
        _openid: OPENID
      })
      .get();
    
    const records = recordsRes.data;
    const reviewTasks = [];
    
    for (const record of records) {
      const lastReviewTime = record.lastReviewTime ? new Date(record.lastReviewTime).getTime() : todayStartMs;
      const nextReviewIndex = record.nextReviewIndex || 0;
      const intervals = [5, 30, 720, 1440, 2880, 5760, 10080, 21600, 43200];
      const intervalMs = intervals[nextReviewIndex] * 60000;
      const nextReviewTime = lastReviewTime + intervalMs;
      
      if (nextReviewTime >= todayStartMs && nextReviewTime <= todayStartMs + 86400000) {
        reviewTasks.push({
          poemId: record.poemId,
          nextReviewTime: nextReviewTime,
          nextReviewIndex: nextReviewIndex
        });
      }
    }
    
    return {
      code: 0,
      message: '查询成功',
      data: {
        reviewCount: reviewTasks.length,
        reviewTasks: reviewTasks
      }
    };
  } catch (err) {
    console.error('查询复习任务失败', err);
    return {
      code: -1,
      message: '查询失败',
      error: err
    };
  }
};
