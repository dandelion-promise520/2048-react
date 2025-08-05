import { Flex, Grid } from "@radix-ui/themes";

  // 2048游戏中的颜色映射
  // const colorMap = {
  //   0: 'bg-gray-100',
  //   2: 'bg-yellow-100',
  //   4: 'bg-yellow-200',
  //   8: 'bg-orange-200',
  //   16: 'bg-orange-300',
  //   32: 'bg-red-300',
  //   64: 'bg-red-400',
  //   128: 'bg-yellow-300',
  //   256: 'bg-yellow-400',
  //   512: 'bg-yellow-500',
  //   1024: 'bg-yellow-600',
  //   2048: 'bg-yellow-700',
  // };

const DecorativeBox = () => {
  return (
    <div className="bg-gray-100 rounded-md  flex items-center justify-center"></div>
  );
};

const App = () => {
  const box = Array(16).fill(null);

  return (
    <Flex justify={"center"} align={"center"} height={"80dvh"}>
      <Grid
        columns="4"
        gap="3"
        className="bg-gray-200 w-[400px] h-[400px] p-3 rounded-lg"
      >
        {box.map(() => (
          <DecorativeBox />
        ))}
      </Grid>
    </Flex>
  );
};

export default App;

// import React from 'react';
// import { Box, Flex, Grid, Text } from '@radix-ui/themes';

// const Table2048 = () => {
//   // 创建4x4的网格数据
//   const gridSize = 4;
//   const gridData = Array(gridSize).fill().map(() =>
//     Array(gridSize).fill().map(() => Math.random() > 0.7 ? Math.pow(2, Math.floor(Math.random() * 3) + 1) : 0)
//   );

//   // 2048游戏中的颜色映射
//   const colorMap = {
//     0: 'bg-gray-100',
//     2: 'bg-yellow-100',
//     4: 'bg-yellow-200',
//     8: 'bg-orange-200',
//     16: 'bg-orange-300',
//     32: 'bg-red-300',
//     64: 'bg-red-400',
//     128: 'bg-yellow-300',
//     256: 'bg-yellow-400',
//     512: 'bg-yellow-500',
//     1024: 'bg-yellow-600',
//     2048: 'bg-yellow-700',
//   };

//   const getCellColor = (value) => {
//     return colorMap[value] || 'bg-purple-500';
//   };

//   return (
//     <Box className="p-4">
//       <Text as="h1" size="6" weight="bold" className="mb-4">4x4 2048风格表格</Text>
//       <Grid
//         columns="4"
//         gap="3"
//         className="w-[400px] h-[400px] bg-gray-200 p-3 rounded-lg"
//       >
//         {gridData.map((row, rowIndex) => (
//           row.map((cell, colIndex) => (
//             <Flex
//               key={`${rowIndex}-${colIndex}`}
//               align="center"
//               justify="center"
//               className={`${getCellColor(cell)} rounded-md h-full w-full aspect-square`}
//             >
//               {cell !== 0 ? (
//                 <Text size="5" weight="bold" className="text-gray-900">
//                   {cell}
//                 </Text>
//               ) : (
//                 <Text size="5" weight="bold" className="opacity-0">0</Text>
//               )}
//             </Flex>
//           ))
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default Table2048;
