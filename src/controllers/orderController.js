const OrderModel = require("../models/orderModel");

const ContactModel = require("../models/ContactModel");

const orderController = {
    async createPurchaseOrder(req, res) {
        try {
            let order = req.body;

            const getLatestOrderIdResult = await OrderModel.getLatestOrderId('PUR');

            let newPurchaseOrderCode = 'PO001';
            
            //console.log(getLatestOrderIdResult[0].length);

            if(getLatestOrderIdResult[0].length > 0) {
                let latestOrderId = getLatestOrderIdResult[0];  //[ { orderCode: 'PO001' } ]

                let arrOrderCode = latestOrderId[0].orderCode.split("PO");

                order.orderCode = 'PO' + String(parseInt(arrOrderCode[1]) + 1).padStart(3, '0');
            }
            else {
                order.orderCode = newPurchaseOrderCode;
            }

            await OrderModel.createOrder(order);

            for (let od_idx = 0; od_idx < order.orderDetail.length; od_idx++) {
                let getLatestOrderDetailIdResult = await OrderModel.getLatestOrderDetailId(order.orderCode);

                let newPurchaseOrderDetailCode = 'PUR00001';

                if(getLatestOrderDetailIdResult[0].length > 0) {
                    let latestOrderDetailId = getLatestOrderDetailIdResult[0];

                    let arrOrderDetailCode = latestOrderDetailId[0].orderDetailCode.split("PUR");

                    order.orderDetail[od_idx].orderDetailCode = 'PUR' + String(parseInt(arrOrderDetailCode[1]) + 1).padStart(5, '0');
                }
                else {
                    order.orderDetail[od_idx].orderDetailCode = newPurchaseOrderDetailCode;
                }

                let order_detail = order.orderDetail[od_idx];
                order_detail.orderCode = order.orderCode;

                await OrderModel.createOrderDetail(order_detail);

                for (let osd_idx = 0; osd_idx < order_detail.orderSubDetail.length; osd_idx++) {
                    let order_sub_detail = order_detail.orderSubDetail[osd_idx];
                    order_sub_detail.orderCode = order.orderCode;
                    order_sub_detail.orderDetailCode = order_detail.orderDetailCode;

                    await OrderModel.createOrderSubDetail(order_sub_detail);
                }

                // Additional to get Supplier Details
                let orderDetailContactDetails = await ContactModel.getContactByContactCode(order.orderDetail[od_idx].contactCode);

                order.orderDetail[od_idx].contactDetails = orderDetailContactDetails[0];
            }

            // Additional to get Order By Details
            let orderByContactDetails = await ContactModel.getContactByContactCode(order.orderBy);

            order.orderByContactDetails = orderByContactDetails[0];

            //console.log(order.orderDetail[0]);
            
            res.json(order);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

    async createSaleOrder(req, res) {
        try {
            let order = req.body;

            const getLatestOrderIdResult = await OrderModel.getLatestOrderId('SLS');

            let newSaleOrderCode = 'SO001';
            
            //console.log(getLatestOrderIdResult[0].length);

            if(getLatestOrderIdResult[0].length > 0) {
                let latestOrderId = getLatestOrderIdResult[0];  //[ { orderCode: 'SO001' } ]

                let arrOrderCode = latestOrderId[0].orderCode.split("SO");

                order.orderCode = 'SO' + String(parseInt(arrOrderCode[1]) + 1).padStart(3, '0');
            }
            else {
                order.orderCode = newSaleOrderCode;
            }

            await OrderModel.createOrder(order);

            for (let od_idx = 0; od_idx < order.orderDetail.length; od_idx++) {
                let getLatestOrderDetailIdResult = await OrderModel.getLatestOrderDetailId(order.orderCode);

                let newSaleOrderDetailCode = 'SLS00001';

                if(getLatestOrderDetailIdResult[0].length > 0) {
                    let latestOrderDetailId = getLatestOrderDetailIdResult[0];

                    let arrOrderDetailCode = latestOrderDetailId[0].orderDetailCode.split("SLS");

                    order.orderDetail[od_idx].orderDetailCode = 'SLS' + String(parseInt(arrOrderDetailCode[1]) + 1).padStart(5, '0');
                }
                else {
                    order.orderDetail[od_idx].orderDetailCode = newSaleOrderDetailCode;
                }

                let order_detail = order.orderDetail[od_idx];
                order_detail.orderCode = order.orderCode;

                await OrderModel.createOrderDetail(order_detail);

                for (let osd_idx = 0; osd_idx < order_detail.orderSubDetail.length; osd_idx++) {
                    let order_sub_detail = order_detail.orderSubDetail[osd_idx];
                    order_sub_detail.orderCode = order.orderCode;
                    order_sub_detail.orderDetailCode = order_detail.orderDetailCode;

                    await OrderModel.createOrderSubDetail(order_sub_detail);
                }

                // Additional to get Supplier Details
                let orderDetailContactDetails = await ContactModel.getContactByContactCode(order.orderDetail[od_idx].contactCode);

                order.orderDetail[od_idx].contactDetails = orderDetailContactDetails[0];
            }

            // Additional to get Order By Details
            let orderByContactDetails = await ContactModel.getContactByContactCode(order.orderBy);

            order.orderByContactDetails = orderByContactDetails[0];

            //console.log(order.orderDetail[0]);
            
            res.json(order);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

    async getAllOrders(req, res) {
        try {
            let orderType = req.params.orderType;

            let [items] = await OrderModel.getAllOrders(orderType);

            // Additional to get Order By Details
            const updatedItems = await Promise.all(
                items.map(async (item) => {
                    let [orderByContactDetails] = await ContactModel.getContactByContactCode(item.orderBy);

                    return {
                        ...item,
                        orderByContactDetails,
                    };
                })
            );

            res.json(updatedItems);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
    
    async getAllOrderDetails(req, res) {
        try {
            let orderCode = req.params.orderCode;

            let [items] = await OrderModel.getAllOrderDetails(orderCode);

            // Get Order's Sub Details with async/await properly
            let updatedItems = await Promise.all(
                items.map(async (item) => {
                    let [orderSubDetail] = await OrderModel.getAllOrderSubDetails(item.orderCode, item.orderDetailCode);

                    let [contactDetails] = await ContactModel.getContactByContactCode(item.contactCode);

                    return {
                        ...item,
                        orderSubDetail,
                        contactDetails,
                    };
                })
            );

            console.log(updatedItems);

            res.json(updatedItems);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
};

module.exports = orderController;