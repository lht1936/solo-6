const express = require('express');
const cors = require('cors');
const axios = require('axios');
const cheerio = require('cheerio');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/weibo-hotsearch', async (req, res) => {
  try {
    const response = await axios.get('https://weibo.com/ajax/side/hotSearch', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://weibo.com/'
      }
    });

    if (response.data && response.data.data && response.data.data.realtime) {
      const hotSearchList = response.data.data.realtime
        .filter((item, index) => index < 20)
        .map((item, index) => ({
          rank: index + 1,
          title: item.note || item.word,
          hotValue: formatNumber(item.num || item.hot_num || 0),
          url: `https://s.weibo.com/weibo?q=${encodeURIComponent(item.note || item.word)}`
        }));

      if (hotSearchList.length > 0) {
        res.json({ success: true, data: hotSearchList, source: '微博官方API' });
        return;
      }
    }

    throw new Error('API返回数据格式异常');
  } catch (error) {
    console.log('微博官方API失败，尝试其他来源:', error.message);
    
    try {
      const response = await axios.get('https://api.vvhan.com/api/hotlist/wbHot', {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
        }
      });

      if (response.data && response.data.data) {
        const hotSearchList = response.data.data.slice(0, 20).map((item, index) => ({
          rank: index + 1,
          title: item.title,
          hotValue: formatNumber(item.hot || 0),
          url: item.url || '#'
        }));

        if (hotSearchList.length > 0) {
          res.json({ success: true, data: hotSearchList, source: '第三方API' });
          return;
        }
      }
      
      throw new Error('第三方API也失败');
    } catch (error2) {
      console.error('获取微博热搜全部失败:', error2.message);
      const mockData = generateMockHotSearch();
      res.json({ success: true, data: mockData, note: '实时获取失败，使用演示数据' });
    }
  }
});

function formatNumber(num) {
  if (num >= 100000000) {
    return (num / 100000000).toFixed(1) + '亿';
  } else if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万';
  }
  return num.toString();
}

app.get('/api/xiaohongshu', async (req, res) => {
  const { keyword } = req.query;

  if (!keyword) {
    return res.status(400).json({ success: false, error: '缺少关键词参数' });
  }

  try {
    const mockPosts = generateMockXiaohongshuPosts(keyword);
    res.json({ success: true, data: mockPosts });
  } catch (error) {
    console.error('获取小红书帖子失败:', error.message);
    res.status(500).json({ success: false, error: '获取数据失败' });
  }
});

function generateMockHotSearch() {
  return [
    { rank: 1, title: 'AI人工智能最新进展', hotValue: '5238901', url: '#' },
    { rank: 2, title: '2024春节档电影票房', hotValue: '4123456', url: '#' },
    { rank: 3, title: '全国降温预警', hotValue: '3892345', url: '#' },
    { rank: 4, title: '新能源汽车销量', hotValue: '3234567', url: '#' },
    { rank: 5, title: '大学生就业形势', hotValue: '2987654', url: '#' },
    { rank: 6, title: '健康饮食新趋势', hotValue: '2678901', url: '#' },
    { rank: 7, title: '旅游攻略分享', hotValue: '2345678', url: '#' },
    { rank: 8, title: '健身打卡挑战', hotValue: '2123456', url: '#' },
    { rank: 9, title: '家居装修灵感', hotValue: '1987654', url: '#' },
    { rank: 10, title: '摄影技巧大全', hotValue: '1765432', url: '#' },
    { rank: 11, title: '护肤品测评', hotValue: '1543210', url: '#' },
    { rank: 12, title: '美食探店推荐', hotValue: '1321098', url: '#' },
    { rank: 13, title: '职场经验分享', hotValue: '1234567', url: '#' },
    { rank: 14, title: '考研备考攻略', hotValue: '1123456', url: '#' },
    { rank: 15, title: '宠物日常萌宠', hotValue: '987654', url: '#' }
  ];
}

function generateMockXiaohongshuPosts(keyword) {
  const images = [
    'https://picsum.photos/400/500?random=1',
    'https://picsum.photos/400/500?random=2',
    'https://picsum.photos/400/500?random=3',
    'https://picsum.photos/400/500?random=4',
    'https://picsum.photos/400/500?random=5',
    'https://picsum.photos/400/500?random=6'
  ];

  const avatars = [
    'https://picsum.photos/100/100?random=101',
    'https://picsum.photos/100/100?random=102',
    'https://picsum.photos/100/100?random=103',
    'https://picsum.photos/100/100?random=104',
    'https://picsum.photos/100/100?random=105',
    'https://picsum.photos/100/100?random=106'
  ];

  const users = ['小丸子在努力', '是七七呀', '探店少女A', '美妆日记', '旅行的猫', '美食探索家'];
  
  const titleTemplates = [
    `🔥 ${keyword}太火了！保姆级攻略码住`,
    `谁懂啊！关于${keyword}我有话要说💬`,
    `✨ ${keyword}最新资讯！看完这篇就够了`,
    `姐妹们！${keyword}真的绝绝子‼️`,
    `📝 ${keyword}详细整理，建议收藏`,
    `关于${keyword}，这篇真的太敢说了！`
  ];

  const contentTemplates = [
    `最近被${keyword}刷屏了！做了超多功课整理出来的干货，姐妹们赶紧收藏起来！亲测有效不踩雷～\n\n真的太喜欢分享这些实用内容了，希望能帮到大家！`,
    `今天来聊聊${keyword}那些事儿～踩过的坑、走过的弯路都整理出来了，不要再浪费钱啦！\n\n觉得有用的话记得点赞收藏哦～`,
    `关于${keyword}的最全攻略来啦！从入门到精通一篇搞定，新手小白也能轻松看懂～\n\n有什么问题评论区见！`,
    `大数据请把这篇推给所有关心${keyword}的姐妹们！熬夜整理出来的精华内容，错过真的会后悔！\n\n关注我不迷路～`,
    `救命！${keyword}真的太绝了！亲身体验分享，看完你就知道为什么这么火了！\n\n姐妹们还有什么想看的评论区告诉我～`,
    `普通人也能看懂的${keyword}科普！用最简单的语言讲明白，看完你也是半个专家！\n\n收藏起来慢慢看～`
  ];

  return titleTemplates.map((title, index) => ({
    id: index + 1,
    title,
    content: contentTemplates[index],
    image: images[index],
    avatar: avatars[index],
    username: users[index],
    likes: Math.floor(Math.random() * 10000) + 100,
    comments: Math.floor(Math.random() * 500) + 10,
    collects: Math.floor(Math.random() * 2000) + 50
  }));
}

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
