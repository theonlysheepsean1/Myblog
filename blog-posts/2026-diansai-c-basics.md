# 嵌入式 C 语言基础：结构体、指针与位运算

> 打电赛前先补 C 语言的三块硬功夫：结构体、指针、位运算。这三样在写单片机底层代码时几乎天天遇到。

## 结构体

把一组相关的数据打包成一个类型，方便管理。

```c
// 定义结构体
struct student
{
    int height;
    char* name;
    int score;
};

// 用 typedef 起个短名字
typedef struct student
{
    int height;
    char* name;
    int score;
} stu;

// 使用
struct student stu1;
stu stu2;
```

## 指针

指针存的是**地址**。

```c
int a = 0;
int* b = &a;   // &a：取 a 的地址
*b;            // *b：取地址里的内容（解引用）
```

- `&` —— 取地址
- `*` —— 取地址里的内容
- `%p` —— 打印地址（pointer）
- 地址类型：`int*`、`char*` 等

### 指针的两个常见用途

**① 定义字符串而不是单个字符**

```c
char* str = "12345";
char* p = str;
// *str == "12345"
// *p   == '1'
```

**② 数组的地址**

```c
int a[5] = {1, 2, 3, 4, 5};
int* p = a;       // 数组名就是数组首地址
// p == &a[0]
// *p == 1

p++;              // 指针可以自增，改变指向的位置
// p == &a[1]
// *p == 2
```

## 位运算

| 运算符 | 名称 |
| ------ | ---- |
| `&` | 与运算 |
| `\|` | 或运算 |
| `<<` | 左移 |
| `>>` | 右移 |

### 典型用途：拆分 / 合并 16 位数据

串口、SPI 一次往往只能传输 8 位，而数据是 16 位的，就要拆成两个字节发，再合并回来：

```c
// 发送端：拆分
uint16_t data = 0xA3B5;          // 1010 0011 1011 0101
uint8_t high_byte = data >> 8;   // 右移 8 位，取高 8 位 → 0xA3
uint8_t low_byte  = data & 0xFF; // 与运算，取低 8 位 → 0xB5

send(high_byte);   // 先发高字节
send(low_byte);    // 再发低字节

// 接收端：合并
uint8_t recv_high = receive();   // 0xA3
uint8_t recv_low  = receive();   // 0xB5
uint16_t result = (recv_high << 8) | recv_low;
// (0xA3 << 8) = 0xA300，再按位或 0x00B5 → 0xA3B5
```

> 核心就一句话：`>>` 取高位，`& 0xFF` 取低位，`<<` 加 `|` 把两半拼回来。
