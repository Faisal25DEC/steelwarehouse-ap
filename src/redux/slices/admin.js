import { createSlice } from '@reduxjs/toolkit';
// utils
import axios from '../../utils/axios';
//
import { dispatch } from '../store';

const initialState = {
  isLoading: false,
  error: null,
  companyList: [],
  departmentList: [],
  designationList : [],
  employeeList: [],
  customerDetailList:[],
  warehouseList:[],
  makeList:[],
  gradeList:[],
  customerList:[],
  subGradeList:[],
  saleCustomerAddressList:[]
};

const slice = createSlice({
  name: 'admin',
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

    getEmployeeListSuccess(state, action) {
      state.isLoading = false;
      state.employeeList = action.payload.employeeList;
    },

    getDesignationListSuccess(state, action) {
      state.isLoading = false;
      state.designationList = action.payload;
    },

    getDepartmentListSuccess(state, action) {
      state.isLoading = false;
      state.departmentList = action.payload;
    },

    getWarehouseListSuccess(state, action) {
      state.isLoading = false;
      state.warehouseList = action.payload;
    },

    getCompanyListSuccess(state, action) {
      state.isLoading = false;
      state.companyList = action.payload;
    },
    
    getMakeListSuccess(state, action) {
      state.isLoading = false;
      state.makeList = action.payload;
    },
    
    getGradeListSuccess(state, action) {
      state.isLoading = false;
      state.gradeList = action.payload;
    },
    
    getSubGradeListSuccess(state, action) {
      state.isLoading = false;
      state.subGradeList = action.payload;
    },
    getCustomerDetailListSuccess(state, action) {
      state.isLoading = false;
      state.customerDetailList = action.payload;
    },
    getCustomerListSuccess(state, action) {
      state.isLoading = false;
      state.customerList = action.payload;
    },
    getSaleCustomerAddressListSuccess(state, action) {
      state.saleCustomerAddressList = action.payload;
    }
  },
});

// Reducer
export default slice.reducer;

export async function updateEmployeeList(id, desc, designationName) {
  try {
    const data = {
      description: desc,
      name: designationName,
    };
    const response = await axios.put(`product/type/${id}`, data);
    return response.data;
  } catch (error) {
    return false;
  }
}



export async function updateDesignationList(id, desc, designationName) {
  try {
    const data = {
      description: desc,
      name: designationName,
    };
    const response = await axios.put(`product/type/${id}`, data);
    return response.data;
  } catch (error) {
    return false;
  }
}

export async function updateCompanyList(id, desc, companyName) {
  try {
    const data = {
      description: desc,
      name: companyName,
    };
    const response = await axios.put(`product/type/${id}`, data);
    return response.data;
  } catch (error) {
    return false;
  }
}

export async function updateDepartmentList(id, desc, departmentName) {
  try {
    const data = {
      description: desc,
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

export async function updateCompanyStatus(typeID, status) {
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

export async function updateWarehouseList(typeID, status) {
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
      const response = await axios.get("designation"); 
      dispatch(slice.actions.getDesignationListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getSaleCustomerAddressList(ID) {
  return async () => {
    try {
      const response = await axios.get(`customer/${ID}/address`); 
      dispatch(slice.actions.getSaleCustomerAddressListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}


export function getCompanyList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("/company"); 
      dispatch(slice.actions.getCompanyListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getEmployeeList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("/employee"); 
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
      const response = await axios.get("/department"); 
      dispatch(slice.actions.getDepartmentListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
export function getWarehouseList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("/warehouse"); 
      dispatch(slice.actions.getWarehouseListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function updateCustomerList() {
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
export function getCustomerDetailList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("customer/detailList"); 
      dispatch(slice.actions.getCustomerDetailListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
export function getCustomerList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("customer"); 
      dispatch(slice.actions.getCustomerListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
export function updateCustomerStatus() {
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

export function updateWarehouseStatus() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/type"); 
      dispatch(slice.actions.getWarehouseListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}

export function getMakeList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/make"); 
      dispatch(slice.actions.getMakeListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
}
export function getGradeList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("/product/grade"); 
      dispatch(slice.actions.getGradeListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  }
};


export function getSubGradeList() {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get("product/grade/subgrade"); 
      dispatch(slice.actions.getSubGradeListSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  }
};