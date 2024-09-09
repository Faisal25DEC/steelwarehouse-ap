import React, { useEffect, useState } from "react";

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
} from "@mui/material";

/**
 * @typedef {Object} SelectedItem
 * @property {number} ID
 * @property {number} qty
 */

/**
 * Renders a table displaying selected items data without the ability to edit them.
 *
 * @param {Object} props - The component props.
 * @param {Array} props.suggestedItems - The list of suggested items.
 * @param {Array<SelectedItem>} props.selectedItems - The list of selected items.
 * @return {JSX.Element} The rendered table component.
 */
const SelectedSuggestItems = ({ suggestedItems, selectedItems }) => {
  const [selectedItemsList, setSelectedItemsList] = useState([]);

  useEffect(() => {
    if (suggestedItems.length > 0 && selectedItems.length > 0) {
      let selectedItemsList = [];

      suggestedItems.forEach((item) => {
        selectedItems.forEach((selectedItem) => {
          if (item.id === selectedItem.ID) {
            selectedItemsList.push(item);
          }
        });
      });

      setSelectedItemsList(selectedItemsList);
    }
  }, [suggestedItems, selectedItems]);
  console.log("orderSugges", suggestedItems);
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Coil No</TableCell>
          <TableCell>Weight (in KG)</TableCell>
          <TableCell>Make</TableCell>
          <TableCell>Item</TableCell>
          <TableCell>Grade</TableCell>
          <TableCell>Thick</TableCell>
          <TableCell>Width</TableCell>
          <TableCell>Quantity</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {selectedItemsList.map((item) => (
          <TableRow key={item.id}>
            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              <Typography variant="subtitle2" noWrap>
                {item.coilNo}
              </Typography>
            </TableCell>
            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              {item.currentWeight}
            </TableCell>
            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              {item.make}
            </TableCell>
            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              {item.type}
            </TableCell>
            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              {item.grade}
            </TableCell>

            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              {item.thick}
            </TableCell>

            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              {item.width}
            </TableCell>
            <TableCell align="left" sx={{ textTransform: "capitalize" }}>
              {
                selectedItems.find(
                  (selectedItem) => selectedItem.ID === item.id
                )?.qty
              }
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default SelectedSuggestItems;
