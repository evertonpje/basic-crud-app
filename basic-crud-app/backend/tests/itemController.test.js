const itemController = require('../controllers/itemController');
const itemModel = require('../models/itemModel');

jest.mock('../models/itemModel');

describe('itemController', () => {
  let req, res;

  beforeEach(() => {
    req = { body: {}, params: {} };
    res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  });

  test('getItems should return all items', () => {
    itemModel.getAllItems.mockReturnValue([{ name: 'Task', completed: false }]);
    itemController.getItems(req, res);
    expect(res.json).toHaveBeenCalledWith({ items: [{ name: 'Task', completed: false }] });
  });

  test('createItem should return 400 if name is missing', () => {
    itemController.createItem(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  test('createItem should create an item', () => {
    req.body = { name: 'New Task' };
    const fakeItem = { name: 'New Task', completed: false };
    itemModel.addItem.mockReturnValue(fakeItem);
    itemController.createItem(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(fakeItem);
  });
});
