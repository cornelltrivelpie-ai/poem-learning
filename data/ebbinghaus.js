// 艾宾浩斯记忆曲线时间间隔（分钟）
const EBBINGHAUS_INTERVALS = [5, 30, 720, 1440, 2880, 5760, 10080, 21600, 43200];

function getNextReviewTime(lastReviewTime, reviewCount) {
  const interval = EBBINGHAUS_INTERVALS[reviewCount] || EBBINGHAUS_INTERVALS[EBBINGHAUS_INTERVALS.length - 1];
  return lastReviewTime + (interval * 60000); 
}

function needsReviewToday(lastReviewTime, reviewCount) {
  const now = new Date().getTime();
  const nextReviewTime = getNextReviewTime(lastReviewTime, reviewCount);
  
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayStartMs = todayStart.getTime();
  
  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);
  const todayEndMs = todayEnd.getTime();
  
  return nextReviewTime >= todayStartMs && nextReviewTime <= todayEndMs;
}

async function getTodayPoems(poems, learningRecords) {
  const learnedIds = new Set(learningRecords.map(r => r.poemId));
  const todayPoems = [];
  const now = new Date().getTime();
  
  for (const record of learningRecords) {
    const lastReviewTime = record.lastReviewTime || now;
    const reviewCount = record.reviewCount || 0;
    
    if (needsReviewToday(lastReviewTime, reviewCount)) {
      const poem = poems.find(p => p.id === record.poemId);
      if (poem) {
        poem.type = 'review';
        poem.reviewCount = reviewCount;
        todayPoems.push(poem);
      }
    }
  }
  
  if (todayPoems.length === 0) {
    const newPoem = poems.find(p => !learnedIds.has(p.id));
    if (newPoem) {
      newPoem.type = 'new';
      todayPoems.push(newPoem);
    }
  }
  
  return todayPoems;
}

module.exports = {
  EBBINGHAUS_INTERVALS,
  getNextReviewTime,
  needsReviewToday,
  getTodayPoems
};
