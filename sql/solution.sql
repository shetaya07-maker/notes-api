select
    orders.order_id,
    customers.customer_name,
    orders.order_total
from orders
inner join customers
    on orders.customer_id = customers.customer_id;