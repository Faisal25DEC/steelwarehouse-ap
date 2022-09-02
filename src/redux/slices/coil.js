import { createSlice } from "@reduxjs/toolkit";
import { func } from "prop-types";
// utils
import axios from "../../utils/axios";
//
import { dispatch } from "../store";

const initialState = {
  isLoading: false,
  error: null,
  coilList: [],
  itemList: [],
  makeList: [],
  gradeList: [],
  coilDetails: {},
  coilNumberList: [],
};

const slice = createSlice({
  name: "coil",
  initialState,
  reducers: {
    // START LOADING
    startLoading(state) {
      state.isLoading = true;
    },

    // HAS ERROR
    hasError(state, action) {
      state.isLoading = false;
      state.error = action.payload;
    },

    // GET COIL LIST
    getCoilListSuccess(state, action) {
      state.isLoading = false;
      state.coilList = action.payload;
    },

    // GET COIL ITEM LIST
    getCoilItemListSuccess(state, action) {
      state.isLoading = false;
      state.itemList = action.payload;
    },
    getCoilMakeListSuccess(state, action) {
      state.isLoading = false;
      state.makeList = action.payload;
    },
    getCoilGradeListSuccess(state, action) {
      state.isLoading = false;
      state.gradeList = action.payload;
    },
    getCoilDetailsSuccess(state, action) {
      state.isLoading = false;
      state.coilDetails = action.payload;
    },
    getCoilNoListSuccess(state, action) {
      state.isLoading = false;
      state.coilNumberList = action.payload;
    },
    getEmployeeListSuccess(state, action) {
      state.isLoading = false;
      state.itemList = action.payload;
    },
    getDesignationListSuccess(state, action) {
      state.isLoading = false;
      state.itemList = action.payload;
    },
    getDepartmentListSuccess(state, action) {
      state.isLoading = false;
      state.itemList = action.payload;
    },
  },
});

// Reducer
export default slice.reducer;

// ----------------------------------------------------------------------

export function getCoilDetails(id) {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`product/${id}`);
      dispatch(slice.actions.getCoilDetailsSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getCoilGradeList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/grade");
      dispatch(slice.actions.getCoilGradeListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getCoilNoList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("coil/companies/coilno");
      dispatch(slice.actions.getCoilNoListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export async function downloadCoilPDF(coilID, coilNumber) {
  try {
    axios.get(`product/${coilID}/downloadPDF`, { responseType: "blob" }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${coilNumber}.pdf`);
      document.body.appendChild(link);
      link.click();
    });
  } catch (error) {
    console.log(error);
  }
}

export async function updateCoilGradeStatus(gradeID, status, isSubGrade) {
  try {
    const data = {
      isActive: status,
    };
    if (!isSubGrade) {
      const response = await axios.put(`product/grade/${gradeID}`, data);
      return response.data.isGradeUpdated;
    }
    const response = await axios.put(`product/grade/subgrade/${gradeID}`, data);
    return response.data.isSubGradeUpdated;
  } catch (error) {
    return false;
  }
}

export function getCoilItemList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/type"); 
      dispatch(slice.actions.getCoilItemListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export async function updateCoilItemList(id, description, itemName) {
  try {
    const data = {
      description: description,
      name: itemName,
    };
    const response = await axios.put(`product/type/${id}`, data);
    return response.data;
  } catch (error) {
    return false;
  }
}
export async function deleteCoilItemList(id) {
  try {
    const response = await axios.delete(`product/type/${id}`);
    console.log(response);
  } catch (error) {
    return false;
  }
}

export async function updateCoilItemStatus(typeID, status) {
  try {
    const data = {
      isActive: status,
    };
    const response = await axios.put(`product/type/${typeID}`, data);
    return response.data.isTypeUpdated;
  } catch (error) {
    return false;
  }
}

export function getCoilMakeList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/make");
      dispatch(slice.actions.getCoilMakeListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export async function updateCoilMakeStatus(makeID, status) {
  try {
    const data = {
      isActive: status,
    };
    const response = await axios.put(`product/make/${makeID}`, data);
    return response.data.isMakeUpdated;
  } catch (error) {
    return false;
  }
}

export function getCoilList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product");
      dispatch(slice.actions.getCoilListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
export async function updateEmployeeList(id, description, employeeName) {
  try {
    const data = {
      description: description,
      name: employeeName,
    };
    const response = await axios.put(`product/type/${id}`, data);
    return response.data;
  } catch (error) {
    return false;
  }
}

export async function updateDesignationList(id, description, designationName) {
  try {
    const data = {
      description: description,
      name: designationName,
    };
    const response = await axios.put(`product/type/${id}`, data);
    return response.data;
  } catch (error) {
    return false;
  }
}

export async function updateDepartmentList(id, description, departmentName) {
  try {
    const data = {
      description: description,
      name: departmentName,
    };
    const response = await axios.put(`product/type/${id}`, data);
    return response.data;
  } catch (error) {
    return false;
  }
}

export async function updateEmployeeStatus(typeID, status) {
  try {
    const data = {
      isActive: status,
    };
    const response = await axios.put(`product/type/${typeID}`, data);
    return response.data.isTypeUpdated;
  } catch (error) {
    return false;
  }
}

export async function updateDesignationStatus(typeID, status) {
  try {
    const data = {
      isActive: status,
    };
    const response = await axios.put(`product/type/${typeID}`, data);
    return response.data.isTypeUpdated;
  } catch (error) {
    return false;
  }
}

export async function updateDepartmentStatus(typeID, status) {
  try {
    const data = {
      isActive: status,
    };
    const response = await axios.put(`product/type/${typeID}`, data);
    return response.data.isTypeUpdated;
  } catch (error) {
    return false;
  }
}


export function getDesignationList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/type"); 
      dispatch(slice.actions.getDesignationListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getEmployeeList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/type"); 
      dispatch(slice.actions.getEmployeeListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getDepartmentList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/type"); 
      dispatch(slice.actions.getDepartmentListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

