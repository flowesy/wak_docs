---
title: WAK后台
slug: /install/Pro-WAKAPI
---

# WAK后台

WAK后台安装以宝塔为例（通用教程）

## 一、前言

- <span class="text-red-500">  最低配置：</span>1核CPU 500M运行内存   --    <span class="text-red-500">推荐配置：</span>2核CPU 2G运行内存

- 此教程为通用教程，开源版同样适用
- 此次安装为Linux（x86/amd64）服务的二进制安装，所以不需要配置对应的开发环境或编译环境

## 二、全新部署

:::tip 安装环境

由于软件运行环境原因，系统必须安装以下环境，请提前部署，以免在正式安装造成安装问题.

如果你不知道你的环境到底是 `64 位` 还是 `32 位`，一般来说就是 `64 位`。

需要用到的环境：

- Mysql：5.7
- Nginx：稳定版即可，没有版本要求（主要用于反向代理）

:::

## 三、交付文件

<img src="/img/install/Pro-WAKAPI/pro-wakapi-01.png" width="400" height="280" alt="交付文件" />

:::tip 交付文件说明

```text showLineNumbers
 .env         #为配置文件，整套系统所有的配置均需要配置这个文件
 aikan-api    #API的二进制文件，整套系统的核心文件
 auth.wak    #授权文件，系统授权必须文件
```

:::

#### tips: 如果你不知道你的环境到底是 `amd64` 还是 `arm`，一般来说就是 `amd64`，一般 `arm` 架构的机器，购买时会特殊标注的。

## 四、上传至宝塔任意目录

<img src="/img/install/Pro-WAKAPI/pro-wakapi-02.png" width="400" height="280" alt="宝塔目录" />

#### 因为我们是go编写的后台，所以我习惯性在/wwwroot目录下新建/go/aikan-api/目录用来存放我们的后台二进制文件

## 五、新建数据库

<img src="/img/install/Pro-WAKAPI/pro-wakapi-05.png" width="650" height="500" alt="新建数据库" />

:::tip 新建数据库

- 1、找到数据库列并点击
- 2、添加数据库
- 3、输入数据库库名字
- 4、输入数据库用户名
- 5、复制自动生成的密码

:::

## 六、改动配置文件（.env）

<img src="/img/install/Pro-WAKAPI/pro-wakapi-06.png" width="850" height="400" alt="改配置文件" />

:::tip 改动配置文件

- 1、找到配置第10
- 2、输入刚刚新建的数据库用户名、库名、密码
- 3、保存关闭

:::

## 七、新建网站-go程序

<img src="/img/install/Pro-WAKAPI/pro-wakapi-03.png" width="750" height="380" alt="新建网站" />

:::tip 新建网站

- 1、点击网站
- 2、找到go，并点击
- 3、新建项目

:::

## 八、新建项目

<img src="/img/install/Pro-WAKAPI/pro-wakapi-04.png" width="650" height="480" alt="新建项目" />

:::tip 新建项目

- 1、找到我们刚刚放入的二进制文件并选中
- 2、项目名称任意
- 3、项目端口默认 ：3009
- 4、运行用户建议选择 : root
- 5、绑定您的域名

:::

## 九、启动项目

<img src="/img/install/Pro-WAKAPI/pro-wakapi-07.png" width="850" height="400" alt="启动项目" />

:::tip 启动项目

- 1、找到我们刚刚新建的go项目
- 2、点击启动，如图所示，即启动成功

:::

## 十、配置伪静态

<img src="/img/install/Pro-WAKAPI/pro-wakapi-08.png" width="850" height="500" alt="配置伪静态" />

:::tip 配置伪静态

- 1、点击我们刚刚新建的网站
- 2、找到伪静态
- 3、把下文的伪静态复制进去并保存

:::

```bash showLineNumbers
 location = /api/v1/chat/ws {
    proxy_pass http://127.0.0.1:3009;

    proxy_http_version 1.1;
    proxy_set_header Upgrade           $http_upgrade;
    proxy_set_header Connection        "upgrade";

    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;

    # 客户端 20s 心跳保活，这里给 1 小时，避免反代先掐断
    proxy_read_timeout 3600s;
    proxy_send_timeout 3600s;
    proxy_buffering    off;
}
```

## 十一、配置https证书

<img src="/img/install/Pro-WAKAPI/pro-wakapi-09.png" width="900" height="600" alt="配置证书" />

:::tip 配置https证书

- 1、点击SSL
- 2、点击免费证书
- 3、申请证书，随便申请，只要是免费的就行

:::

#### 致此安装结束

## 帮我安装🔍

[技术支持](/support/)
