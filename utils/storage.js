// 存储工具
const STORAGE_KEY_LEARNING_RECORDS = 'learning_records';
const STORAGE_KEY_OPENID = 'openid';

function getOpenid() {
  return wx.getStorageSync(STORAGE_KEY_OPENID);
}

function setOpenid(openid) {
  wx.setStorageSync(STORAGE_KEY_OPENID, openid);
}

function getLearningRecords() {
  const records = wx.getStorageSync(STORAGE_KEY_LEARNING_RECORDS);
  return records ? JSON.parse(records) : [];
}

function saveLearningRecord(record) {
  const records = getLearningRecords();
  const existingIndex = records.findIndex(r => r.poemId === record.poemId);
  
  if (existingIndex !== -1) {
    // 更新现有记录
    records[existingIndex] = {
      ...records[existingIndex],
      ...record,
      updatedAt: new Date().getTime()
    };
  } else {
    // 添加新记录
    records.push({
      ...record,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime()
    });
  }
  
  wx.setStorageSync(STORAGE_KEY_LEARNING_RECORDS, JSON.stringify(records));
}

function updateReviewCount(poemId) {
  const records = getLearningRecords();
  const record = records.find(r => r.poemId === poemId);
  
  if (record) {
    const nextReviewCount = (record.reviewCount || 0) + 1;
    const now = new Date().getTime();
    
    const updatedRecord = {
      ...record,
      reviewCount: nextReviewCount,
      lastReviewTime: now,
      updatedAt: now
    };
    
    saveLearningRecord(updatedRecord);
    return updatedRecord;
  }
  
  return null;
}

module.exports = {
  getOpenid,
  setOpenid,
  getLearningRecords,
  saveLearningRecord,
  updateReviewCount
};
