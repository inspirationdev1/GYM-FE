import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import { apiUrl } from '../../../environment';

const getMonthlyJoined = async () => {
    try {
        const response = await axios.get(`${apiUrl}/members/monthly-member`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error fetching data : ', error);
    }

}

const threeDayExpire = async () => {
    try {
        const response = await axios.get(`${apiUrl}/members/within-3-days-expiring`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error fetching data : ', error);
    }

}

const fourToSevenDaysExpire = async () => {
    try {
        const response = await axios.get(`${apiUrl}/members/within-4-7-expiring`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error fetching data : ', error);
    }

}

const expired = async () => {
    try {
        const response = await axios.get(`${apiUrl}/members/expired-member`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error fetching data : ', error);
    }
}

const inActiveMembers = async () => {
    try {
        const response = await axios.get(`${apiUrl}/members/inactive-member`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error fetching data : ', error);
    }
}

export { getMonthlyJoined, threeDayExpire, fourToSevenDaysExpire, expired,inActiveMembers };