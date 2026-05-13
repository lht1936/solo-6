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
    const response = await axios.get('https://s.weibo.com/top/summary', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://weibo.com/'
      }
    });

    const $ = cheerio.load(response.data);
    const hotSearchList = [];

    $('#pl_top_realtimehot table tbody tr').each((index, element) => {
      if (index === 0) return;
      
      const $td = $(element).find('td');
      const rank = $(element).find('td.td-01').text().trim();
      const title = $(element).find('td.td-02 a').text().trim();
      const hotValue = $(element).find('td.td-02 span').text().trim();
      const url = 'https://s.weibo.com' + $(element).find('td.td-02 a').attr('href');

      if (title) {
        hotSearchList.push({
          rank: rank || index,
          title,
          hotValue,
          url
        });
      }
    });

    if (hotSearchList.length === 0) {
      const mockData = generateMockHotSearch();
      res.json({ success: true, data: mockData });
    } else {
      res.json({ success: true, data: hotSearchList });
    }
  } catch (error) {
    console.error('获取微博热搜失败:', error.message);
    const mockData = generateMockHotSearch();
    res.json({ success: true, data: mockData, note: '使用模拟数据' });
  }
});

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

  const users = ['小红薯123', '生活达人', '探店小能手', '美妆博主', '旅行家', '美食控'];
  
  const templates = [
    `终于找到关于「${keyword}」的最全攻略了！亲测有效，姐妹们收藏起来！`,
    `分享我的${keyword}心得体会，这些坑千万别踩！`,
    `${keyword}详细教程来啦！新手也能轻松学会～`,
    `关于${keyword}你必须知道的几件事，干货满满！`,
    `我宣布这是${keyword}天花板！太绝了！`,
    `普通人如何玩转${keyword}？手把手教你！`
  ];

  return templates.map((content, index) => ({
    id: index + 1,
    title: `${keyword} - ${['超详细攻略', '心得分享', '入门教程', '避坑指南', '好物推荐', '经验总结'][index]}`,
    content,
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
