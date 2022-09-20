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
  destinationList: [],
  employeeList: []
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
      state.employeeList = action.payload;
    },

    getDesignationListSuccess(state, action) {
      state.isLoading = false;
      state.destinationList = action.payload;
    },

    getDepartmentListSuccess(state, action) {
      state.isLoading = false;
      state.departmentList = action.payload;
    },

    getCompanyListSuccess(state, action) {
      state.isLoading = false;
      state.companyList = action.payload;
    },
  },
});

// Reducer
export default slice.reducer;

export async function updateEmployeeList(id, description, designationName) {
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

export async function updateCompanyList(id, description, companyName) {
  try {
    const data = {
      description: description,
      name: companyName,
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


