# 我点点点！！ 自动点击神器-避免滑鼠手

## VibraClick

首先介绍第一款懒人神器：vClick，有的也叫小蜜蜂滑鼠連點程式。它只有一个功能，鼠标单击。
![monkey-laptop.gif|700](https://img.lannhub.cn/monkey-laptop.gif)

老版本1.06长这样
![10ms.png](https://img.lannhub.cn/10ms.webp)

安装包也不大，只有200kb  
![198k.png](https://img.lannhub.cn/198k.png)

看这繁体字能知道这不是大陆人，一个香港人-加賀師傅做的。[官网](https://vibra.click/)上的名字是： 自動連點滑鼠
![image.png](https://img.lannhub.cn/e07ff848-46e3-4b91-92f2-cece0211f0f5.webp)

我觉得比较意思的是这位大师的自我介绍，玄学科学两手抓，左手编程右手[算命](https://masterkaga.com/)，哈哈哈，很好玩。
![image.png](https://img.lannhub.cn/b332cb02-a600-4508-bee3-30212861c80e.webp)
![image.png](https://img.lannhub.cn/90ae9541-46cd-4ce7-a5db-b21e266f1cfc.webp)

我第一次使用它是因为我要在[Architizer](https://architizer.com/firms/)，一个我们行业网站上爬点数据，这些网站上有很多我的潜在客户。需要滚动鼠标滑轮+点击文字才会出现更多的数据：
![image.png](https://img.lannhub.cn/93a3a357-7117-4cb1-a098-16c7f981d4cb.webp)

当时滚动插件好找，但是又点击又滚动的不好找，所以当时找到vClick，它小巧玲珑所以我一直保存在电脑上。新版1.07软件安装包稍微大点，界面是这样的：
![gui01.png|700](https://img.lannhub.cn/gui01.webp)

点击启动滑鼠连点功能，按下F2（可以自己设置开始和结束的热键）就会自动点击了；速度最快可以设置成10ms。我测试了一下，让他一直点击，最快平均大概有13CPS（每秒13次点击））。
![13cps.png](https://img.lannhub.cn/13cps.webp)

你有没有好奇为什么既然是一个点击器，它为什么不是那种极致的快，并且还有抖动？感觉模仿人点击似的？嗯，感觉对了，干外贸的我初衷是为了让他辅助我爬数据，后来去官网发现人家就是一款专门给游戏辅助的软件,防止‘滑鼠手’，哈哈哈这个说法很有意思。
![滑鼠手.gif|700](https://img.lannhub.cn/%E6%BB%91%E9%BC%A0%E6%89%8B.gif)

## MouseClickTool

既然，vClick是为游戏准备的，它里面有一些优化文件啥的，如果只要点击这个功能，文件一定能减小不少。这个是[拉姬云](https://lalaki.cn/)做的[MouseClickTool_minimal](https://github.com/lalakii/MouseClickTool),仅仅有5kb大小：
![MouseClickTool_minimal.png|700](https://img.lannhub.cn/MouseClickTool_minimal.webp)

间隔可以设置成1毫秒，它的CPS可以达到60
![long.svg](https://img.lannhub.cn/long.webp)

## 拉希电击器

你觉得5k还差点意思，有没有那种更小的？ 有滴兄嘚, 来看下这款 [拉希电击器](https://lx.9o0d.top/),它只有2kb大小。朴实无华，界面没有任何其他花哨的东西，启动方式默认是Ctrl+Alt+F7，CPS也能达到60
![image.png|orig](https://img.lannhub.cn/7a5af73f-c8da-4482-89d9-b0193b0aecc9.webp)

## PowerShell脚本

既然我们不关注界面，那么能不能更小一点？自动电击器的本质就是调用 Win32 API 里面的 SendInput()函数来执行点击。其实可以用PowerShell脚本来执行，下面是代码：

```powershell
$d='using System.Runtime.InteropServices;public class U{[DllImport("user32.dll")]public static extern void mouse_event(int f,int x,int y,int d,int e);[DllImport("user32.dll")]public static extern short GetAsyncKeyState(int k);}'
Add-Type -TypeDefinition $d;$o=0
while($true){if([U]::GetAsyncKeyState(113)-band 1){$o=-bnot$o;Start-Sleep -Milliseconds 200}if($o){[U]::mouse_event(6,0,0,0,0)}}
```

复制脚代码保存为ps1文件，右键使用Powershell运行，再按下F2就可以自动点击了，很暴力的那种自动点击。 有多暴力呢，大概这样：1981CPS，这是我电脑的极限了，哈哈哈。
![image.png](https://img.lannhub.cn/5f180f20-46ff-47e8-bc4d-fab66fd06176.webp)

## 获取方式

我已经整理好4款点击器，放在了[蓝奏云](https://wwbog.lanzoub.com/b0szen9yj
)上，密码：fi07  
![image.png](https://img.lannhub.cn/1798777456.webp)

为了防止Windows defender 误杀，vClick设置了压缩密码：lannhub.cn
解压后是这样的：
![image.png](https://img.lannhub.cn/0f32512f-8b49-4fcb-b15b-9901029679ae.webp)
亦或者你也可以支持开发者去各自官网下载。